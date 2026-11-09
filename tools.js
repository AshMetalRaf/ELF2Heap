function stringToEndianHex(str, endian = 'big') {
    const hexBytes = Array.from(str, c => c.charCodeAt(0).toString(16).padStart(2, '0'));
    while (hexBytes.length % 4 !== 0) hexBytes.push("00");

    const chunks = [];
    for (let i = 0; i < hexBytes.length; i += 4) {
        let bytes = hexBytes.slice(i, i + 4);
        if (endian === 'little') bytes = bytes.reverse();
        chunks.push("0x" + bytes.join(''));
    }

    return chunks.join(", ");
}

document.querySelectorAll('.tab').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const tab = btn.getAttribute('data-tab');
        document.querySelectorAll('.panel').forEach(p => {
            if (p.id === tab) {
                p.classList.remove('hidden');
                p.setAttribute('aria-hidden', 'false');
            } else {
                p.classList.add('hidden');
                p.setAttribute('aria-hidden', 'true');
            }
        });
    });
});

// converter tab logic
const inputEl = document.getElementById('input');
const outputEl = document.getElementById('output');
const copyBtn = document.getElementById('copyBtn');
const downloadBtn = document.getElementById('downloadBtn');
const endianSelect = document.getElementById('endianSelect');

function convertLines() {
    const endian = endianSelect.value;
    const lines = inputEl.value.split(/\r?\n/);
    const out = [];
    for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        out.push(`${stringToEndianHex(trimmed, endian)} = ${trimmed}`);
    }
    outputEl.textContent = out.join('\n');
}

inputEl.addEventListener('input', convertLines);
endianSelect.addEventListener('change', convertLines);

convertLines();

function flash(el, text = 'Copied!', ms = 1200) {
    const old = el.textContent;
    el.textContent = text;
    setTimeout(() => el.textContent = old, ms);
}

function copyText(text, button) {
    if (!text) { alert('Nothing to copy'); return; }
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text)
            .then(() => flash(button, 'Copied!'))
            .catch(err => alert('Copy failed: ' + err));
    } else {
        alert('Clipboard API not supported');
    }
}

copyBtn.addEventListener('click', () => copyText(outputEl.textContent, copyBtn));

downloadBtn.addEventListener('click', () => {
    const txt = outputEl.textContent;
    if (!txt) { alert('Nothing to download'); return; }
    const blob = new Blob([txt], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const filename = `${endianSelect.value}_endian_output.txt`;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
});

// ascii align tab logic
const alignInputEl = document.getElementById('alignInput');
const alignOutputEl = document.getElementById('alignOutput');
const copyAlignBtn = document.getElementById('copyAlignBtn');
const downloadAlignBtn = document.getElementById('downloadAlignBtn');

function alignLines() {
    const padChar = "\u00A0"; // alt+255 non breaking space so it works with RA code notes
    const lines = alignInputEl.value.split(/\r?\n/).filter(Boolean);
    if (!lines.length) {
        alignOutputEl.value = '';
        return;
    }

    let maxLen = 0;
    lines.forEach(l => {
        const parts = l.split("=");
        if (parts[0].trim().length > maxLen) maxLen = parts[0].trim().length;
    });

    const aligned = lines.map(l => {
        let [left, right] = l.split("=");
        if (!right) right = "";
        left = left.trim();
        right = right.trim();
        const padding = padChar.repeat(maxLen - left.length + 1);
        return left + padding + "= " + right;
    });

    alignOutputEl.value = aligned.join("\n");
}

alignInputEl.addEventListener('input', alignLines);

copyAlignBtn.addEventListener('click', () => copyText(alignOutputEl.value, copyAlignBtn));
downloadAlignBtn.addEventListener('click', () => {
    const txt = alignOutputEl.value;
    if (!txt) { alert('Nothing to download'); return; }
    const blob = new Blob([txt], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'aligned.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
});

alignLines();

const dumpTab = document.getElementById('dump');
if (dumpTab) {
    const startAddrEl = dumpTab.querySelector('#startAddr');
    const endAddrEl = dumpTab.querySelector('#endAddr');
    const offsetEl = dumpTab.querySelector('#offsetEl');
    const firstCounterEl = dumpTab.querySelector('#firstCounter');
    const dumpTextEl = dumpTab.querySelector('#dumpText');

    const generateDumpBtn = dumpTab.querySelector('#generateDumpBtn');
    const dumpOutputEl = dumpTab.querySelector('#dumpOutput');
    const copyDumpBtn = dumpTab.querySelector('#copyDumpBtn');
    const downloadDumpBtn = dumpTab.querySelector('#downloadDumpBtn');

    function parseHexOrFail(s) {
        if (typeof s === 'number') return s;
        const cleaned = s.toString().replace(/\s+/g, '').replace(/^0x/i, '');
        const n = parseInt(cleaned, 16);
        return Number.isNaN(n) ? NaN : n;
    }

    function generateDump() {
        const start = parseHexOrFail(startAddrEl.value) || 0;
        const end = parseHexOrFail(endAddrEl.value) || 0;
        const inc = parseHexOrFail(offsetEl.value) || 1;
        let counter = Number(firstCounterEl.value) || 1;

        if (Number.isNaN(start) || Number.isNaN(end) || Number.isNaN(inc) || inc <= 0) {
            alert('Please provide valid hex start/end and a positive hex increment (e.g. 0x0C)');
            return;
        }

        const template = 'N0:0x{addr}:"{text}"';
        const texts = dumpTextEl.value.split(/\r?\n/).map(t => t.trim()).filter(Boolean);
        if (texts.length === 0) texts.push('[32-bit] Example');

        const lines = [];
        let addr = start;
        let ti = 0;

        while (addr <= end) {
            const rawText = texts[ti % texts.length];
            const addrHex = addr.toString(16).padStart(8, '0');

            const textWithCounter = `${rawText} ${counter}`;
            const line = template
                .replace(/{addr}/g, addrHex)
                .replace(/{text}/g, textWithCounter);

            lines.push(line);

            addr += inc;
            counter += 1;
            ti += 1;

            if (lines.length > 1000000) {
                alert('Too many lines — aborted');
                break;
            }
        }

        dumpOutputEl.textContent = lines.join('\n');
    }

    generateDumpBtn.addEventListener('click', generateDump);
    copyDumpBtn.addEventListener('click', () => copyText(dumpOutputEl.textContent, copyDumpBtn));
    downloadDumpBtn.addEventListener('click', () => {
        const txt = dumpOutputEl.textContent;
        if (!txt) { alert('Nothing to download'); return; }
        const blob = new Blob([txt], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'dump.txt';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
    });
}