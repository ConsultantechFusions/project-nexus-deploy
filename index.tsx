// @ts-nocheck
// Fix: Add declarations for global libraries to prevent "Cannot find name" errors.
declare var Dexie: any;
declare var Papa: any;
declare var THREE: any;

import { GoogleGenAI, Modality } from "@google/genai";

// --- GLOBAL STATE & INITIALIZATION ---

let ai;
try {
  ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
} catch (e) {
  console.error("Failed to initialize GoogleGenAI", e);
  alert("Could not initialize AI services. Please check your API key setup.");
}

const db = new Dexie('ProjectNexusDB');
db.version(1).stores({
    contacts: 'id, fullName, company, *emails, *phones'
});

let contacts = [];
let duplicateGroups = [];
let scene, camera, renderer, particles, animationId;
let isVoiceListening = false;
let recognition;
let rotationSpeedY = 0.001; // For 3D galaxy control

// Web Audio API setup for enhanced TTS playback
let outputAudioContext;
try {
    // Fix: Cast window to `any` to access browser-prefixed `webkitAudioContext` without TypeScript errors.
    outputAudioContext = new ((window as any).AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
} catch (e) {
    console.error("Web Audio API is not supported in this browser.");
    alert("Your browser does not support the Web Audio API, which is required for advanced audio playback. Voice features may be limited.");
}

// --- CORE FUNCTIONS ---

// Fix: Make the 'event' parameter optional to handle calls from both UI events and voice commands.
function switchView(viewName: string, event?: Event) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

    const view = document.getElementById(viewName);
    const navButton = document.getElementById(`nav-${viewName}`);

    if (view) view.classList.add('active');
    if (navButton) navButton.classList.add('active');

    if (viewName === 'dashboard') {
        updateDashboard();
    } else if (viewName === '3d') {
        setTimeout(() => init3DView(), 50); // Delay to ensure canvas is visible
    }
}

async function handleFiles(files: FileList) {
    showLoading('Processing files...');
    try {
        const newContacts = [];
        for (const file of Array.from(files)) {
            const parsed = await parseFile(file);
            newContacts.push(...parsed);
        }

        // Add new contacts to existing list and save
        contacts.push(...newContacts);
        await saveContacts();

        hideLoading();
        // Fix: Convert number to string for `textContent`.
        document.getElementById('contactCount').textContent = contacts.length.toString();
        speak(`Successfully imported ${newContacts.length} new contacts. You now have a total of ${contacts.length} contacts.`);
        updateDashboard();
        
    } catch (error) {
        hideLoading();
        alert(`❌ Error: ${error.message}`);
        console.error("File handling error:", error);
    }
}

async function parseFile(file) {
    const text = await file.text();
    const ext = file.name.split('.').pop().toLowerCase();
    let parsedContacts = [];

    if (ext === 'csv') {
        parsedContacts = parseCSV(text, file.name);
    } else if (ext === 'vcf' || ext === 'vcard') {
        parsedContacts = parseVCF(text, file.name);
    } else if (ext === 'json') {
        parsedContacts = parseJSON(text, file.name);
    } else if (ext === 'ldif') {
        parsedContacts = parseLDIF(text, file.name);
    }
    return parsedContacts;
}

// --- PARSING LOGIC ---

function parseCSV(text, filename) {
    const result = Papa.parse(text, { header: true, skipEmptyLines: true });
    return result.data.map(row => ({
        id: 'contact_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
        fullName: row.name || row['full name'] || row.fullname ||
            `${row['first name'] || ''} ${row['last name'] || ''}`.trim() || 'Unnamed',
        company: row.company || row.organization || '',
        emails: [row.email || row['email address']].filter(Boolean),
        phones: [row.phone || row['phone number'] || row.mobile].filter(Boolean),
        sourceFile: filename,
        createdAt: Date.now()
    }));
}

function parseVCF(text, filename) {
    const vcards = text.split(/(?=BEGIN:VCARD)/gi);
    return vcards.map(vcard => {
        if (!vcard.trim()) return null;
        const contact = {
            id: 'contact_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
            fullName: '', company: '', emails: [], phones: [], sourceFile: filename, createdAt: Date.now()
        };
        vcard.split('\n').forEach(line => {
            if (line.startsWith('FN:')) contact.fullName = line.substring(3).trim();
            else if (line.startsWith('ORG:')) contact.company = line.substring(4).trim();
            else if (line.startsWith('EMAIL')) {
                const email = line.split(':')[1]; if (email) contact.emails.push(email.trim());
            } else if (line.startsWith('TEL')) {
                const phone = line.split(':')[1]; if (phone) contact.phones.push(phone.trim());
            }
        });
        if (!contact.fullName) contact.fullName = 'Unnamed Contact';
        return contact;
    }).filter(Boolean);
}

function parseJSON(text, filename) {
    const data = JSON.parse(text);
    const items = Array.isArray(data) ? data : [data];
    return items.map(item => ({
        id: item.id || 'contact_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
        fullName: item.fullName || item.name || 'Unnamed',
        company: item.company || '',
        emails: Array.isArray(item.emails) ? item.emails : (item.email ? [item.email] : []),
        phones: Array.isArray(item.phones) ? item.phones : (item.phone ? [item.phone] : []),
        sourceFile: filename,
        createdAt: Date.now()
    }));
}

function parseLDIF(text, filename) {
    const entries = text.split(/\n\s*\n/);
    return entries.map(entry => {
        if (!entry.trim()) return null;
        const contact = {
            id: 'contact_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
            fullName: '', company: '', emails: [], phones: [], sourceFile: filename, createdAt: Date.now()
        };
        entry.split('\n').forEach(line => {
            const [key, ...valueParts] = line.split(':');
            const value = valueParts.join(':').trim();
            if (key.toLowerCase() === 'cn') contact.fullName = value;
            else if (key.toLowerCase() === 'o' || key.toLowerCase() === 'company') contact.company = value;
            else if (key.toLowerCase() === 'mail') contact.emails.push(value);
            else if (key.toLowerCase() === 'telephonenumber' || key.toLowerCase() === 'mobile') contact.phones.push(value);
        });
        if (!contact.fullName) contact.fullName = 'Unnamed Contact';
        return contact;
    }).filter(Boolean);
}

// --- DATABASE & UI UPDATES ---

async function saveContacts() {
    await db.contacts.clear();
    await db.contacts.bulkPut(contacts);
}

async function loadContacts() {
    contacts = await db.contacts.toArray();
    // Fix: Convert number to string for `textContent`.
    document.getElementById('contactCount').textContent = contacts.length.toString();
    updateDashboard();
}

function updateDashboard() {
    const total = contacts.length;
    const withCompany = contacts.filter(c => c.company).length;
    const withEmail = contacts.filter(c => c.emails && c.emails.length > 0).length;
    const withPhone = contacts.filter(c => c.phones && c.phones.length > 0).length;
    // Fix: Convert numbers to strings for `textContent`.
    document.getElementById('totalContacts').textContent = total.toString();
    document.getElementById('withCompany').textContent = withCompany.toString();
    document.getElementById('withEmail').textContent = withEmail.toString();
    document.getElementById('withPhone').textContent = withPhone.toString();
    // Fix: Cast element to HTMLTableSectionElement to access `insertRow`.
    const tbody = document.getElementById('contactsBody') as HTMLTableSectionElement;
    tbody.innerHTML = '';
    if (contacts.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align: center; opacity: 0.6;">No contacts yet. Upload some files to get started!</td></tr>';
    } else {
        contacts.slice(0, 100).forEach(contact => { // Show only top 100 for performance
            const row = tbody.insertRow();
            row.insertCell(0).textContent = contact.fullName;
            row.insertCell(1).textContent = contact.company || '-';
            row.insertCell(2).textContent = (contact.emails || [])[0] || '-';
            row.insertCell(3).textContent = (contact.phones || [])[0] || '-';
        });
    }
}

// --- 3D VISUALIZATION ---

function init3DView() {
    const canvas = document.getElementById('canvas3D') as HTMLCanvasElement;
    if (!canvas || !window.THREE) return;
    if (renderer) {
        if (animationId) cancelAnimationFrame(animationId);
        renderer.dispose();
        scene.clear();
    }
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050812);
    camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    camera.position.z = 100;
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    createContactParticles();
    const ambientLight = new THREE.AmbientLight(0x404040);
    scene.add(ambientLight);
    const pointLight = new THREE.PointLight(0x00f3ff, 1, 100);
    pointLight.position.set(10, 10, 10);
    scene.add(pointLight);
    let isDragging = false, previousMousePosition = { x: 0, y: 0 };
    canvas.onmousedown = () => isDragging = true;
    canvas.onmouseup = () => isDragging = false;
    canvas.onmouseleave = () => isDragging = false;
    canvas.onmousemove = (e) => {
        if (isDragging && particles) {
            const deltaX = e.offsetX - previousMousePosition.x;
            const deltaY = e.offsetY - previousMousePosition.y;
            particles.rotation.y += deltaX * 0.01;
            particles.rotation.x += deltaY * 0.01;
        }
        previousMousePosition = { x: e.offsetX, y: e.offsetY };
    };
    canvas.onwheel = (e) => {
        e.preventDefault();
        camera.position.z += e.deltaY * 0.1;
        camera.position.z = Math.max(50, Math.min(200, camera.position.z));
    };
    animate();
}

function createContactParticles() {
    if (particles) scene.remove(particles);
    if (contacts.length === 0) return;
    const geometry = new THREE.BufferGeometry();
    const positions = [], colors = [];
    const maxContacts = Math.min(contacts.length, 5000);
    for (let i = 0; i < maxContacts; i++) {
        const contact = contacts[i];
        const phi = Math.acos(-1 + (2 * i) / maxContacts);
        const theta = Math.sqrt(maxContacts * Math.PI) * phi;
        const radius = 50;
        positions.push(
            radius * Math.cos(theta) * Math.sin(phi),
            radius * Math.sin(theta) * Math.sin(phi),
            radius * Math.cos(phi)
        );
        if (contact.company) colors.push(0, 1, 0.62); // Green
        else if (contact.emails && contact.emails.length > 0) colors.push(0, 0.95, 1); // Blue
        else colors.push(0.71, 0, 1); // Purple
    }
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    const material = new THREE.PointsMaterial({ size: 1.5, vertexColors: true });
    particles = new THREE.Points(geometry, material);
    scene.add(particles);
}

function animate() {
    animationId = requestAnimationFrame(animate);
    if (particles) {
        particles.rotation.y += rotationSpeedY;
        // Add pulsing effect to make the galaxy more "effective"
        const time = Date.now() * 0.002;
        const material = particles.material as THREE.PointsMaterial;
        material.size = 1.5 + Math.sin(time) * 0.4;
        material.needsUpdate = true;
    }
    if (renderer && scene && camera) renderer.render(scene, camera);
}


// --- LOCAL AI ANALYSIS ---

function findDuplicates() {
    showLoading('Analyzing contacts for duplicates...');
    setTimeout(() => {
        const resultsDiv = document.getElementById('analysisResults');
        resultsDiv.innerHTML = '<h3 style="color: var(--neon-blue); margin-bottom: 20px;">🔍 Duplicate Detection Results</h3>';
        duplicateGroups = [];
        const emailMap = new Map(), phoneMap = new Map(), nameMap = new Map();
        contacts.forEach((contact, index) => {
            (contact.emails || []).forEach(email => {
                const normalized = email.toLowerCase().trim();
                if (emailMap.has(normalized)) duplicateGroups.push({ type: 'email', contacts: [emailMap.get(normalized), index], value: email });
                else emailMap.set(normalized, index);
            });
            (contact.phones || []).forEach(phone => {
                const normalized = phone.replace(/\D/g, '');
                if (phoneMap.has(normalized)) duplicateGroups.push({ type: 'phone', contacts: [phoneMap.get(normalized), index], value: phone });
                else phoneMap.set(normalized, index);
            });
            const normalizedName = contact.fullName.toLowerCase().trim();
            if (normalizedName && normalizedName !== 'unnamed' && normalizedName !== 'unnamed contact') {
                if (nameMap.has(normalizedName)) duplicateGroups.push({ type: 'name', contacts: [nameMap.get(normalizedName), index], value: contact.fullName });
                else nameMap.set(normalizedName, index);
            }
        });
        if (duplicateGroups.length === 0) {
            resultsDiv.innerHTML += '<div class="result-item success">✅ <strong>No duplicates found!</strong><br>Your contact list is clean.</div>';
        } else {
            resultsDiv.innerHTML += `<div class="result-item warning">⚠️ Found <strong>${duplicateGroups.length} potential duplicates</strong></div>`;
            duplicateGroups.slice(0, 10).forEach((dup, i) => {
                const c1 = contacts[dup.contacts[0]];
                const c2 = contacts[dup.contacts[1]];
                resultsDiv.innerHTML += `<div class="result-item"><strong>Duplicate #${i + 1} - ${dup.type.toUpperCase()} Match</strong><br>📝 Contact 1: ${c1.fullName} ${c1.company ? '(' + c1.company + ')' : ''}<br>📝 Contact 2: ${c2.fullName} ${c2.company ? '(' + c2.company + ')' : ''}<br>🔗 Shared ${dup.type}: ${dup.value}</div>`;
            });
            resultsDiv.innerHTML += `<div class="result-item success">💡 <strong>Tip:</strong> Click "Auto-Merge Duplicates" to automatically merge these contacts!</div>`;
        }
        hideLoading();
    }, 500);
}

function analyzeDataQuality() {
    showLoading('Analyzing data quality...');
    setTimeout(() => {
        const resultsDiv = document.getElementById('analysisResults');
        resultsDiv.innerHTML = '<h3 style="color: var(--neon-blue); margin-bottom: 20px;">📊 Data Quality Analysis</h3>';
        const total = contacts.length;
        if (total === 0) {
            resultsDiv.innerHTML += `<div class="result-item warning">No contacts to analyze.</div>`;
            hideLoading();
            return;
        }
        const missingEmail = contacts.filter(c => !c.emails || c.emails.length === 0).length;
        const missingPhone = contacts.filter(c => !c.phones || c.phones.length === 0).length;
        const missingCompany = contacts.filter(c => !c.company).length;
        const complete = contacts.filter(c => c.company && c.emails && c.emails.length > 0 && c.phones && c.phones.length > 0).length;
        // Fix: Perform numeric comparison before converting to a string with `toFixed`.
        const completionRateValue = total > 0 ? (complete / total) * 100 : 0;
        const completionRate = completionRateValue.toFixed(1);
        resultsDiv.innerHTML += `<div class="result-item ${completionRateValue > 70 ? 'success' : 'warning'}"><strong>📈 Overall Data Completeness: ${completionRate}%</strong></div><div class="result-item"><strong>📊 Detailed Breakdown:</strong><br>✅ Complete contacts: ${complete} (${completionRate}%)<br>⚠️ Missing email: ${missingEmail}<br>⚠️ Missing phone: ${missingPhone}<br>⚠️ Missing company: ${missingCompany}</div>`;
        hideLoading();
    }, 500);
}

async function autoMergeDuplicates() {
    if (duplicateGroups.length === 0) {
        alert('⚠️ Please run "Find Duplicates" first!'); return;
    }
    if (!confirm(`🔗 This will merge ${duplicateGroups.length} duplicate groups. Continue?`)) return;
    showLoading('Merging duplicates...');
    const toDelete = new Set();
    let mergedCount = 0;
    duplicateGroups.forEach(dup => {
        const [idx1, idx2] = dup.contacts;
        if (toDelete.has(idx1) || toDelete.has(idx2)) return;
        const c1 = contacts[idx1], c2 = contacts[idx2];
        c1.fullName = c1.fullName.length > c2.fullName.length ? c1.fullName : c2.fullName;
        c1.company = c1.company || c2.company;
        c1.emails = [...new Set([...(c1.emails || []), ...(c2.emails || [])])];
        c1.phones = [...new Set([...(c1.phones || []), ...(c2.phones || [])])];
        toDelete.add(idx2);
        mergedCount++;
    });
    contacts = contacts.filter((_, index) => !toDelete.has(index));
    await saveContacts();
    // Fix: Convert number to string for `textContent`.
    document.getElementById('contactCount').textContent = contacts.length.toString();
    duplicateGroups = [];
    hideLoading();
    const resultsDiv = document.getElementById('analysisResults');
    resultsDiv.innerHTML = `<h3 style="color: var(--neon-blue); margin-bottom: 20px;">✅ Merge Complete!</h3><div class="result-item success"><strong>🎉 Successfully merged ${mergedCount} duplicate groups!</strong><br>📊 New total: ${contacts.length} contacts<br>🗑️ Removed: ${toDelete.size} duplicate entries</div>`;
    updateDashboard();
}

// --- EXPORT ---

function exportContacts(format) {
    if (contacts.length === 0) {
        alert('⚠️ No contacts to export!'); return;
    }
    showLoading(`Exporting to ${format.toUpperCase()}...`);
    setTimeout(() => {
        let content, filename, mimeType;
        if (format === 'csv') {
            content = Papa.unparse(contacts);
            filename = 'contacts-export.csv'; mimeType = 'text/csv';
        } else if (format === 'vcf') {
            content = contacts.map(c => `BEGIN:VCARD\nVERSION:3.0\nFN:${c.fullName}\n${c.company ? `ORG:${c.company}\n` : ''}${(c.emails || []).map(e => `EMAIL:${e}\n`).join('')}${(c.phones || []).map(p => `TEL:${p}\n`).join('')}END:VCARD`).join('\n');
            filename = 'contacts-export.vcf'; mimeType = 'text/vcard';
        } else if (format === 'json') {
            content = JSON.stringify(contacts, null, 2);
            filename = 'contacts-export.json'; mimeType = 'application/json';
        }
        const blob = new Blob([content], { type: mimeType });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = filename;
        a.click(); URL.revokeObjectURL(a.href);
        hideLoading();
    }, 500);
}


// --- GEMINI AI & VOICE ASSISTANT ---

async function speak(text) {
    if (!ai || !outputAudioContext || !text) {
        console.warn("AI/Audio not ready or no text, using fallback speech.");
        const utterance = new SpeechSynthesisUtterance(text || "I am unable to speak right now.");
        window.speechSynthesis.speak(utterance);
        return;
    }

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-preview-tts",
            contents: [{ parts: [{ text: text }] }],
            config: {
                responseModalities: [Modality.AUDIO],
                speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } } },
            },
        });
        const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (base64Audio) {
            const audioBuffer = await decodeAudioData(decode(base64Audio), outputAudioContext, 24000, 1);
            const source = outputAudioContext.createBufferSource();
            source.buffer = audioBuffer;
            source.connect(outputAudioContext.destination);
            source.start();
        }
    } catch (error) {
        console.error("Error generating Gemini speech:", error);
        // Fallback to browser's native speech to avoid recursion on error
        const utterance = new SpeechSynthesisUtterance("I encountered an error trying to speak.");
        window.speechSynthesis.speak(utterance);
    }
}

function toggleVoice() {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
        alert('⚠️ Voice recognition not supported. Use a modern browser like Chrome.'); return;
    }
    isVoiceListening = !isVoiceListening;
    const button = document.getElementById('voiceButton'), status = document.getElementById('voiceStatus');
    if (isVoiceListening) {
        button.classList.add('listening'); status.classList.add('active'); status.textContent = "Listening...";
        // Fix: Cast window to `any` to access non-standard SpeechRecognition APIs.
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        recognition.continuous = false; recognition.interimResults = false;
        recognition.onresult = (event) => {
            const transcript = event.results[event.results.length - 1][0].transcript.trim();
            status.textContent = `Processing: "${transcript}"`;
            handleVoiceCommand(transcript);
        };
        recognition.onend = () => {
            if (isVoiceListening) recognition.start(); // Keep listening
        };
        recognition.start();
    } else {
        button.classList.remove('listening'); status.classList.remove('active');
        if (recognition) recognition.stop();
    }
}

async function handleVoiceCommand(command) {
    const prompt = `
        You are the voice assistant for Project Nexus, a contact intelligence hub.
        Analyze the user's command and respond with a JSON object with two keys: "response" (a string to speak back) and "action" (an object with "name" and optional "args").

        Possible action names: 'switchView', 'findDuplicates', 'analyzeDataQuality', 'autoMergeDuplicates', 'exportContacts', 'setRotation', 'zoom', 'generalQuery', 'countContacts', 'unknown'.
        - For 'setRotation', args can be 'faster', 'slower', 'stop'.
        - For 'zoom', args can be 'in', 'out'.
        - For 'switchView', args can be 'upload', 'dashboard', '3d', 'ai'.

        User command: "${command}"

        JSON Response:
    `;

    try {
        const result = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: { responseMimeType: "application/json" }
        });
        const aiResponse = JSON.parse(result.text);

        speak(aiResponse.response);

        const { name, args } = aiResponse.action;
        switch (name) {
            case 'switchView': switchView(args); break;
            case 'findDuplicates': switchView('ai'); findDuplicates(); break;
            case 'analyzeDataQuality': switchView('ai'); analyzeDataQuality(); break;
            case 'autoMergeDuplicates': switchView('ai'); autoMergeDuplicates(); break;
            case 'exportContacts': exportContacts(args); break;
            case 'countContacts': speak(`There are ${contacts.length} contacts loaded.`); break;
            case 'setRotation':
                switchView('3d');
                if (args === 'faster') rotationSpeedY += 0.002;
                else if (args === 'slower') rotationSpeedY -= 0.002;
                else if (args === 'stop') rotationSpeedY = 0;
                rotationSpeedY = Math.max(-0.01, Math.min(0.01, rotationSpeedY));
                break;
            case 'zoom':
                switchView('3d');
                camera.position.z += (args === 'in' ? -10 : 10);
                camera.position.z = Math.max(50, Math.min(200, camera.position.z));
                break;
            case 'generalQuery':
                switchView('ai');
                // Fix: Cast element to HTMLInputElement to access `value` property.
                (document.getElementById('aiQueryInput') as HTMLInputElement).value = command;
                askGemini();
                break;
        }
    } catch (error) {
        console.error('Error handling voice command:', error);
        speak("I had trouble understanding that. Please try again.");
    } finally {
        const status = document.getElementById('voiceStatus');
        if (isVoiceListening) status.textContent = "Listening...";
    }
}


async function askGemini() {
    // Fix: Cast element to HTMLInputElement to access `value` property.
    const queryInput = document.getElementById('aiQueryInput') as HTMLInputElement;
    const query = queryInput.value;
    if (!query) {
        alert("Please enter a question for the AI."); return;
    }
    
    if (contacts.length === 0) {
        alert("Please upload some contacts before asking the AI."); return;
    }

    showLoading("Consulting the AI...");
    const resultsDiv = document.getElementById('analysisResults');
    resultsDiv.innerHTML = `<h3>🤖 AI Analysis for: "${query}"</h3><p>Thinking...</p>`;
    
    // Use a smaller sample for the prompt to avoid exceeding limits
    const contactSample = contacts.length > 200 
        ? contacts.slice(0, 200) 
        : contacts;

    const prompt = `
        You are an expert data analyst for the "Project Nexus" contact intelligence hub.
        Based on the following JSON data of contacts, please provide a concise but insightful answer to the user's question.
        Present your answer in a clean, readable format. Use **bolding for emphasis**.

        Contact Data Sample (first ${contactSample.length} of ${contacts.length} total):
        ${JSON.stringify(contactSample, null, 2)}

        User's Question: "${query}"

        Your Analysis:
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-pro",
            contents: prompt,
        });
        
        // Sanitize and format the response to be more readable and "effective"
        const sanitizedText = response.text.replace(/</g, "&lt;").replace(/>/g, "&gt;");
        const formattedHtml = sanitizedText
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\n/g, '<br>');

        resultsDiv.innerHTML = `<h3>🤖 AI Analysis for: "${query}"</h3><div class="ai-response-content">${formattedHtml}</div>`;
        speak("Here is the analysis I've prepared for you.");
    } catch (error) {
        console.error("Gemini query error:", error);
        resultsDiv.innerHTML = `<div class="result-item warning"><strong>Error:</strong> Could not get a response from the AI.</div>`;
        speak("I'm sorry, I was unable to complete the analysis.");
    } finally {
        hideLoading();
    }
}


// --- UTILITY & EVENT LISTENERS ---

function showLoading(text = 'Processing...') {
    document.getElementById('loadingText').textContent = text;
    document.getElementById('loading').classList.add('active');
}

function hideLoading() {
    document.getElementById('loading').classList.remove('active');
}

// Audio decoding helpers for TTS
function decode(base64) {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) bytes[i] = binaryString.charCodeAt(i);
    return bytes;
}

async function decodeAudioData(data, ctx, sampleRate, numChannels) {
    const dataInt16 = new Int16Array(data.buffer);
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
    for (let channel = 0; channel < numChannels; channel++) {
        const channelData = buffer.getChannelData(channel);
        for (let i = 0; i < frameCount; i++) {
            channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
        }
    }
    return buffer;
}


document.addEventListener('DOMContentLoaded', () => {
    // Nav buttons
    document.getElementById('nav-upload').onclick = (e) => switchView('upload', e);
    document.getElementById('nav-dashboard').onclick = (e) => switchView('dashboard', e);
    document.getElementById('nav-3d').onclick = (e) => switchView('3d', e);
    document.getElementById('nav-ai').onclick = (e) => switchView('ai', e);

    // Drop zone
    const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('fileInput');
    dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.classList.add('dragging'); });
    dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragging'));
    dropZone.addEventListener('drop', (e) => { e.preventDefault(); dropZone.classList.remove('dragging'); handleFiles(e.dataTransfer.files); });
    // Fix: Cast event target to HTMLInputElement to access the `files` property.
    fileInput.addEventListener('change', (e) => handleFiles((e.target as HTMLInputElement).files));

    // AI Buttons
    document.getElementById('findDuplicatesBtn').onclick = findDuplicates;
    document.getElementById('analyzeDataQualityBtn').onclick = analyzeDataQuality;
    document.getElementById('autoMergeDuplicatesBtn').onclick = autoMergeDuplicates;
    document.getElementById('exportCsvBtn').onclick = () => exportContacts('csv');
    document.getElementById('exportVcfBtn').onclick = () => exportContacts('vcf');
    document.getElementById('exportJsonBtn').onclick = () => exportContacts('json');
    document.getElementById('askAIButton').onclick = askGemini;

    // Voice assistant
    document.getElementById('voiceButton').onclick = toggleVoice;
    
    // Window resize
    window.addEventListener('resize', () => {
        if (renderer && camera) {
            const canvas = document.getElementById('canvas3D') as HTMLCanvasElement;
            if (canvas) {
                camera.aspect = canvas.clientWidth / canvas.clientHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(canvas.clientWidth, canvas.clientHeight);
            }
        }
    });

    // Initial load
    loadContacts();
});