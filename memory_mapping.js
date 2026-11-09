// ──────────────── memory mapping tab, sourced from: https://github.com/RetroAchievements/rcheevos

const memoryMappings = {
    '3DO': `
CPU: ARM60
0x000000-0x1FFFFF: Main RAM (2MB)
`,
    'Amiga': `
CPU: Motorola 68000
0x000000-0x07FFFF: Main RAM (Chip RAM, 512KB)
0x080000-0x0FFFFF: Extended RAM (Chip RAM, additional 512KB)
`,
    'Amstrad CPC': `
CPU: Zilog Z80A
0x0000-0x003F: Firmware
0x0040-0xB0FF: System RAM
0x0B100-0x0BFFF: Stack and Firmware Data
0x0C000-0x0FFFF: Screen Memory
0x010000-0x08FFFF: Extended RAM
`,
    'Apple II': `
CPU: MOS Technology 6502
0x0000-0xFFFF: Main RAM
0x010000-0x01FFFF: Auxillary RAM
`,
    'Arcadia 2001': `
CPU: Signetics 2650A
0x0000-0x00FF: System RAM (Bank 3)
0x0100-0x01FF: I/O Area
0x0200-0x02FF: System RAM (Bank 4)
`,
    'Arduboy': `
CPU: Atmel AVR (ATmega32u4)
0x0000-0x00FF: Registers
0x0100-0x0AFF: System RAM (2.5KB)
0x0B00-0x0EFF: EEPROM
`,
    'Atari 2600': `
CPU: MOS Technology 6507
0x0000-0x007F: System RAM (128 Bytes)
`,
    'Atari 7800': `
CPU: MOS Technology 6502C
0x0000-0x17FF: Hardware Interface
0x1800-0x27FF: System RAM
0x2800-0x2FFF: Mirrored RAM
0x3000-0x37FF: Mirrored RAM
0x3800-0x3FFF: Mirrored RAM
0x4000-0x7FFF: Cartridge RAM (Save RAM)
0x8000-0xFFFF: Cartridge ROM
`,
    'Atari Jaguar': `
CPU: Motorola 68000 / Custom DSPs
0x000000-0x1FFFFF: System RAM (2MB DRAM)
`,
    'Atari Lynx': `
CPU: MOS Technology 65SC02
0x0000-0x00FF: Zero Page
0x0100-0x01FF: Stack
0x0200-0x0FBFF: System RAM
0x0FC00-0x0FCFF: SUZY hardware access
0x0FD00-0x0FDFF: MIKEY hardware access
0x0FE00-0x0FFF7: Boot ROM
0x0FFF8-0x0FFFF: Hardware vectors
`,
    'ColecoVision': `
CPU: Zilog Z80A
0x0000-0x03FF: System RAM (Main)
0x0400-0x23FF: SGM Low RAM (Virtual)
0x2400-0x83FF: SGM High RAM (Virtual)
`,
    'Commodore 64': `
CPU: MOS Technology 6510
0x0000-0x03FF: Kernel RAM
0x0400-0x07FF: Screen RAM
0x0800-0x09FFF: System RAM
0x0A000-0x0BFFF: System RAM
0x0C000-0x0CFFF: System RAM
0x0D000-0x0DFFF: System RAM
0x0E000-0x0FFFF: System RAM
`,
    'Dreamcast': `
CPU: Hitachi SH-4
0x00000000-0x00FFFFFF: System RAM (16MB)
`,
    'Elektor TV Games Computer': `
CPU: Signetics 2650
0x0000-0x13FF: System RAM
0x1400-0x14FF: Unused (Mirror)
0x1500-0x16FF: I/O Area
0x1700-0x17FF: System RAM
`,
    'Fairchild Channel F': `
CPU: Fairchild F8
0x00000000-0x0000003F: System RAM (Registers)
0x00000040-0x0000083F: Video RAM
0x00000840-0x0001083F: Cartridge RAM
0x00010840-0x00010C3F: F2102 RAM
`,
    'Famicom Disk System': `
CPU: Ricoh 2A03 (NES-compatible)
0x0000-0x07FF: System RAM
0x0800-0x0FFF: Mirror RAM
0x1000-0x17FF: Mirror RAM
0x1800-0x1FFF: Mirror RAM
0x2000-0x2007: PPU Register
0x2008-0x3FFF: Mirrored PPU Register
0x4000-0x4017: APU and I/O register
0x4018-0x401F: APU and I/O test register
0x4020-0x40FF: FDS I/O registers
0x4100-0x5FFF: Cartridge data (Readonly)
0x6000-0xDFFF: FDS RAM
0xE000-0xFFFF: FDS BIOS ROM (Readonly)
`,
    'GameBoy': `
CPU: Sharp LR35902
0x0000-0x00FF: Interrupt vector
0x0100-0x014F: Cartridge header (Readonly)
0x0150-0x3FFF: Cartridge ROM (fixed)
0x4000-0x7FFF: Cartridge ROM (paged)
0x8000-0x97FF: Tile RAM
0x9800-0x9BFF: BG1 map data
0x9C00-0x9FFF: BG2 map data
0xA000-0xBFFF: Cartridge RAM (Bank 0)
0xC000-0xCFFF: System RAM (fixed)
0xD000-0xDFFF: System RAM (fixed)
0xE000-0xFDFF: Echo RAM
0xFE00-0xFE9F: Sprite RAM
0xFEA0-0xFEFF: Unused
0xFF00-0xFF7F: Hardware I/O
0xFF80-0xFFFE: Quick RAM
0xFFFF-0xFFFF: Interrupt enable
0x010000-0x015FFF: Unused (GBC exclusive)
0x016000-0x033FFF: Cartridge RAM (Banks 1-15)
`,
    'MegaDuck': `
CPU: Sharp LR35902
0x0000-0x00FF: Interrupt vector
0x0100-0x014F: Cartridge header (Readonly)
0x0150-0x3FFF: Cartridge ROM (fixed)
0x4000-0x7FFF: Cartridge ROM (paged)
0x8000-0x97FF: Tile RAM
0x9800-0x9BFF: BG1 map data
0x9C00-0x9FFF: BG2 map data
0xA000-0xBFFF: Cartridge RAM (Bank 0)
0xC000-0xCFFF: System RAM (fixed)
0xD000-0xDFFF: System RAM (fixed)
0xE000-0xFDFF: Echo RAM
0xFE00-0xFE9F: Sprite RAM
0xFEA0-0xFEFF: Unused
0xFF00-0xFF7F: Hardware I/O
0xFF80-0xFFFE: Quick RAM
0xFFFF-0xFFFF: Interrupt enable
0x010000-0x015FFF: Unused (GBC exclusive)
0x016000-0x033FFF: Cartridge RAM (Banks 1-15)
`,
    'GameBoy Color': `
CPU: Sharp LR35902
0x0000-0x00FF: Interrupt vector
0x0100-0x014F: Cartridge header (Readonly)
0x0150-0x3FFF: Cartridge ROM (fixed)
0x4000-0x7FFF: Cartridge ROM (paged)
0x8000-0x97FF: Tile RAM
0x9800-0x9BFF: BG1 map data
0x9C00-0x9FFF: BG2 map data
0xA000-0xBFFF: Cartridge RAM (Bank 0)
0xC000-0xCFFF: System RAM (Bank 0)
0xD000-0xDFFF: System RAM (Bank 1)
0xE000-0xFDFF: Echo RAM
0xFE00-0xFE9F: Sprite RAM
0xFEA0-0xFEFF: Unused
0xFF00-0xFF7F: Hardware I/O
0xFF80-0xFFFE: Quick RAM
0xFFFF-0xFFFF: Interrupt enable
0x010000-0x015FFF: System RAM (Banks 2-7)
0x016000-0x033FFF: Cartridge RAM (Banks 1-15)
`,
    'GameBoy Advance': `
CPU: ARM7TDMI
0x000000-0x007FFF: System RAM (32KB Internal)
0x008000-0x047FFF: System RAM (256KB External)
0x048000-0x057FFF: Save RAM (64KB Game Pak SRAM)
`,
    'Game Gear': `
CPU: Zilog Z80
0x000000-0x001FFF: System RAM
0x002000-0x009FFF: Cartridge RAM (Save RAM)
`,
    'Intellivision': `
CPU: General Instrument CP1610
0x000000-0x00007F: Video RAM (Padding)
0x000080-0x00027F: STIC Registers
0x000280-0x00047F: Unused
0x000480-0x000DFF: System RAM
0x000E00-0x00107F: Unused
0x001080-0x00407F: Cartridge RAM
0x004080-0x00807F: Unused
0x008080-0x00C07F: Cartridge RAM
0x00C080-0x01007F: Video RAM
0x010080-0x04007F: Cartridge RAM
`,
    'Interton VC 4000': `
CPU: Signetics 2650
0x000000-0x0003FF: Cartridge RAM
0x000400-0x0004FF: I/O Area
0x000500-0x0005FF: System RAM
`,
    'Magnavox Odyssey 2': `
CPU: Intel 8021
0x0000-0x003F: Internal RAM
0x0040-0x013F: External RAM
`,
    'Master System': `
CPU: Zilog Z80
0x000000-0x001FFF: System RAM
0x002000-0x009FFF: Cartridge RAM (Save RAM)
`,
    'MegaDrive': `
CPU: Motorola 68000
0x000000-0x00FFFF: System RAM
0x010000-0x01FFFF: Cartridge RAM (Save RAM)
`,
    'MegaDrive 32X': `
CPU: Dual Hitachi SH-2 / Motorola 68000
0x000000-0x00FFFF: System RAM (Main MegaDrive RAM)
0x010000-0x04FFFF: 32X RAM
0x050000-0x05FFFF: Cartridge RAM (Save RAM)
`,
    'MSX': `
CPU: Zilog Z80
0x000000-0x07FFFF: System RAM (Paged RAM, up to 512KB)
`,
    'MS-DOS': `
CPU: Intel 8086 / 8088 (and later x86 processors)
0x00000000-0x0009FFFF: Game Conventional Memory
0x000A0000-0x000FFFFF: Padding (Reserved)
0x00100000-0x0019FFFF: OS Conventional Memory
0x001A0000-0x001FFFFF: Padding (Reserved)
0x00200000-0x041FFFFF: Expanded Memory (Up to 64MB Mapped)
`,
    'Neo Geo Pocket': `
CPU: Toshiba TLCS-900H
0x000000-0x003FFF: System RAM
`,
    'Neo Geo CD': `
CPU: Motorola 68000
0x000000-0x00F2FF: System RAM (User Work RAM)
0x00F300-0x00FFFF: Reserved RAM (System)
`,
    'NES': `
CPU: Ricoh 2A03
0x0000-0x07FF: System RAM
0x0800-0x0FFF: Mirror RAM
0x1000-0x17FF: Mirror RAM
0x1800-0x1FFF: Mirror RAM
0x2000-0x2007: PPU Register
0x2008-0x3FFF: Mirrored PPU Register
0x4000-0x4017: APU and I/O register
0x4018-0x401F: APU and I/O test register
0x4020-0x5FFF: Cartridge data (Readonly)
0x6000-0x7FFF: Cartridge RAM (Save RAM)
0x8000-0xFFFF: Cartridge ROM (Readonly)
`,
    'Nintendo 64': `
CPU: MIPS R4300i
0x000000-0x1FFFFF: System RAM (RDRAM 1)
0x200000-0x3FFFFF: System RAM (RDRAM 2)
0x400000-0x7FFFFF: System RAM (Expansion Pak)
`,
    'Nintendo DS': `
CPU: Dual ARM7TDMI / ARM946E-S
0x0000000-0x03FFFFF: System RAM (4MB)
0x0400000-0x0FFFFFF: Unused (DSi exclusive padding)
0x1000000-0x1003FFF: Data TCM
`,
    'Nintendo DSi': `
CPU: Dual ARM7TDMI / ARM946E-S
0x0000000-0x0FFFFFF: System RAM (16MB)
0x1000000-0x1003FFF: Data TCM
`,
    'Oric': `
CPU: MOS Technology 6502
0x000000-0x00FFFF: System RAM (Up to 64KB)
`,
    'PC-8800': `
CPU: NEC PD780C (Zilog Z80-compatible)
0x000000-0x00FFFF: Main RAM
0x010000-0x010FFF: Text VRAM
`,
    'PC Engine': `
CPU: Hudson Soft HuC6280
0x000000-0x001FFF: System RAM (8KB)
`,
    'PC Engine CD': `
CPU: Hudson Soft HuC6280
0x000000-0x001FFF: System RAM (8KB)
0x002000-0x011FFF: CD RAM
0x012000-0x041FFF: Super System Card RAM
0x042000-0x0427FF: CD Battery-backed RAM (Save RAM)
`,
    'PC-FX': `
CPU: NEC V810
0x000000-0x1FFFFF: System RAM (2MB)
0x200000-0x207FFF: Internal Backup Memory (Save RAM)
0x208000-0x20FFFF: External Backup Memory (Save RAM)
`,
    'PlayStation': `
CPU: MIPS R3000
0x000000-0x00FFFF: Kernel RAM
0x010000-0x1FFFFF: System RAM
0x200000-0x2003FF: Scratchpad RAM
`,
    'PlayStation 2': `
CPU: Emotion Engine
0x00000000-0x000FFFFF: Kernel RAM
0x00100000-0x01FFFFFF: System RAM
0x02000000-0x02003FFF: Scratchpad RAM
`,
    'PlayStation Portable': `
CPU: MIPS R4000 (Allegrex)
0x00000000-0x007FFFFF: Kernel RAM (32MB/64MB models)
0x00800000-0x01FFFFFF: System RAM (32MB/64MB models)
`,
    'Pokemon Mini': `
CPU: V3085
0x000000-0x000FFF: BIOS RAM
0x001000-0x001FFF: System RAM
`,
    'Sega CD': `
CPU: Motorola 68000 / Custom ASIC
0x000000-0x00FFFF: 68000 RAM (Main Genesis Work RAM)
0x010000-0x08FFFF: CD PRG RAM
0x090000-0x0AFFFF: CD WORD RAM
`,
    'Sega Saturn': `
CPU: Dual Hitachi SH-2
0x000000-0x0FFFFF: Work RAM Low
0x100000-0x1FFFFF: Work RAM High
`,
    'SG-1000': `
CPU: Zilog Z80
0x000000-0x0003FF: System RAM
0x000400-0x001FFF: Extended RAM (Expansion B)
0x002000-0x003FFF: Extended RAM (Expansion A)
0x004000-0x005FFF: Extended RAM (Cartridge)
`,
    'Super Cassette Vision': `
CPU: Epoch Super Cassette Vision CPU (uPD7801G)
0x000000-0x000FFF: System ROM (BIOS, Readonly)
0x001000-0x001FFF: Unused
0x002000-0x003FFF: Video RAM
0x004000-0x007FFFU: Unused
0x008000-0x00FF7F: Cartridge RAM
0x00FF80-0x00FFFF: System RAM
`,
    'Super Nintendo': `
CPU: Ricoh 5A22 (65C816-compatible)
0x000000-0x01FFFF: System RAM (WRAM)
0x020000-0x09FFFF: Cartridge RAM (Save RAM)
0x0A0000-0x0A07FF: I-RAM (SA-1)
`,
    'Thomson TO8': `
CPU: Motorola 6809
0x000000-0x07FFFF: System RAM
`,
    'TI-83': `
CPU: Zilog Z80
0x000000-0x007FFF: System RAM
`,
    'TIC-80': `
CPU: Custom (Emulated)
0x000000-0x003FFF: Video RAM
0x004000-0x005FFF: Tile RAM
0x006000-0x007FFF: Sprite RAM
0x008000-0x00FF7F: MAP RAM
0x00FF80-0x00FF8B: Input State
0x00FF8C-0x014003: Sound RAM
0x014004-0x014403: Persistent Memory (Save RAM)
0x014404-0x014603: Sprite Flags
0x014604-0x014E03: System Font
0x014E04-0x017FFF: System RAM
`,
    'Uzebox': `
CPU: ATMEL AVR 8-bit Microcontroller
0x000000-0x000FFF: System RAM
`,
    'Vectrex': `
CPU: Motorola 68A09
0x000000-0x0003FF: System RAM
`,
    'Virtual Boy': `
CPU: NEC V810
0x000000-0x00FFFF: System RAM (WRAM)
0x010000-0x01FFFF: Cartridge RAM (Save RAM)
`,
    'Watara Supervision': `
CPU: Zilog Z80
0x0000-0x1FFF: System RAM
0x2000-0x3FFF: Registers
0x4000-0x5FFF: Video RAM
`,
    'WASM-4': `
CPU: WebAssembly (WASM)
0x000000-0x00FFFF: System RAM (64KB)
`,
    'Wii': `
CPU: IBM PowerPC Broadway / Hollywood (Graphics)
0x00000000-0x017FFFFF: System RAM (24MB Main RAM)
0x01800000-0x0FFFFFFF: Unused
0x10000000-0x13FFFFFF: System RAM (64MB GDDR3)
`,
    'WonderSwan': `
CPU: NEC V30 MZ
0x000000-0x00FFFF: System RAM (64KB)
0x010000-0x08FFFF: Cartridge RAM (Save RAM)
`,
    'ZX Spectrum': `
CPU: Zilog Z80
0x00000-0x03FFF: Screen RAM (RAM Bank 5 on 128K)
0x04000-0x07FFF: System RAM (RAM Bank 2 on 128K)
0x08000-0x0BFFF: System RAM (RAM Bank 0 on 128K)
0x0C000-0x0FFFF: System RAM (RAM Bank 1 on 128K)
0x10000-0x13FFF: System RAM (RAM Bank 3 on 128K)
0x14000-0x17FFF: System RAM (RAM Bank 4 on 128K)
0x18000-0x1BFFF: System RAM (RAM Bank 6 on 128K)
0x1C000-0x1FFFF: Screen RAM (RAM Bank 7 on 128K)
`,
};

const memTab = document.getElementById('mem');

if (memTab) {
    const btnContainer = document.createElement('div');
    btnContainer.className = 'console-buttons';
    memTab.appendChild(btnContainer);

    const mappingDisplay = document.createElement('pre');
    mappingDisplay.id = 'mappingDisplay';
    memTab.appendChild(mappingDisplay);

    Object.keys(memoryMappings).forEach(consoleName => {
        const btn = document.createElement('button');
        btn.textContent = consoleName;
        btn.addEventListener('click', () => {
            displayMapping(consoleName);
            Array.from(btnContainer.children).forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
        btnContainer.appendChild(btn);
    });

    function displayMapping(consoleName) {
        mappingDisplay.textContent = memoryMappings[consoleName];
    }

    const firstConsole = Object.keys(memoryMappings)[0];
    if (firstConsole) displayMapping(firstConsole);

    if (btnContainer.firstChild) {
        btnContainer.firstChild.classList.add('active');
    }
}