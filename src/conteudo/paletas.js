// Paletas inspiradas no Pixilart / Lospec. Hex em minúsculo, com #.
const cores = (...hexes) => hexes.map((valor, i) => ({
  nome: `Cor ${i + 1}`,
  valor: valor.startsWith('#') ? valor.toLowerCase() : `#${valor.toLowerCase()}`
}));

export const paletas = [
  {
    id: 'emmy',
    nome: 'Emmy',
    cores: [
      { nome: 'Rosa', valor: '#ff5fa2' },
      { nome: 'Lilás', valor: '#ae8be8' },
      { nome: 'Roxo', valor: '#6a4fa3' },
      { nome: 'Creme', valor: '#fff4e8' },
      { nome: 'Amarelo', valor: '#f2cf84' },
      { nome: 'Vermelho', valor: '#e8344a' },
      { nome: 'Noite', valor: '#1b1030' },
      { nome: 'Branco', valor: '#ffffff' },
      { nome: 'Verde Claro', valor: '#43863b' },
      { nome: 'Verde Escuro', valor: '#003603' }
    ]
  },
  {
    id: 'pixilart',
    nome: 'Pixilart',
    cores: cores(
      '000000', 'ffffff', 'f44336', 'e91e63', '9c27b0', '673ab7', '3f51b5', '2196f3',
      '03a9f4', '00bcd4', '009688', '4caf50', '8bc34a', 'cddc39', 'ffeb3b', 'ffc107',
      'ff9800', 'ff5722', '795548', '9e9e9e', '607d8b'
    )
  },
  {
    id: 'sweetie16',
    nome: 'Sweetie 16',
    cores: cores(
      '1a1c2c', '5d275d', 'b13e53', 'ef7d57', 'ffcd75', 'a7f070', '38b764', '257179',
      '29366f', '3b5dc9', '41a6f6', '73eff7', 'f4f4f4', '94b0c2', '566c86', '333c57'
    )
  },
  {
    id: 'pico8',
    nome: 'PICO-8',
    cores: cores(
      '000000', '1d2b53', '7e2553', '008751', 'ab5236', '5f574f', 'c2c3c7', 'fff1e8',
      'ff004d', 'ffa300', 'ffec27', '00e436', '29adff', '83769c', 'ff77a8', 'ffccaa'
    )
  },
  {
    id: 'dawnbringer16',
    nome: 'DawnBringer 16',
    cores: cores(
      '140c1c', '442434', '30346d', '4e4a4e', '854c30', '346524', 'd04648', '757161',
      '597dce', 'd27d2c', '8595a1', '6daa2c', 'd2aa99', '6dc2ca', 'dad45e', 'deeed6'
    )
  },
  {
    id: 'dawnbringer32',
    nome: 'DawnBringer 32',
    cores: cores(
      '000000', '222034', '45283c', '663931', '8f563b', 'df7126', 'd9a066', 'eec39a',
      'fbf236', '99e550', '6abe30', '37946e', '4b692f', '524b24', '323c39', '3f3f74',
      '306082', '5b6ee1', '639bff', '5fcde4', 'cbdbfc', 'ffffff', '9badb7', '847e87',
      '696a6a', '595652', '76428a', 'ac3232', 'd95763', 'd77bba', '8f974a', '8a6f30'
    )
  },
  {
    id: 'endesga32',
    nome: 'Endesga 32',
    cores: cores(
      'be4a2f', 'd77643', 'ead4aa', 'e4a672', 'b86f50', '733e39', '3e2731', 'a22633',
      'e43b44', 'f77622', 'feae34', 'fee761', '63c74d', '3e8948', '265c42', '193c3e',
      '124e89', '0099db', '2ce8f5', 'ffffff', 'c0cbdc', '8b9bb4', '5a6988', '3a4466',
      '262b44', '181425', 'ff0044', '68386c', 'b55088', 'f6757a', 'e8b796', 'c28569'
    )
  },
  {
    id: 'endesga64',
    nome: 'Endesga 64',
    cores: cores(
      'ff0040', '131313', '1b1b1b', '272727', '3d3d3d', '5d5d5d', '858585', 'b4b4b4',
      'ffffff', 'c7cfdd', '92a1b9', '657392', '424c6e', '2a2f4e', '1a1932', '0e071b',
      '1c121c', '391f21', '5d2c28', '8a4836', 'bf6f4a', 'e69c69', 'f6ca9f', 'f9e6cf',
      'edab50', 'e07438', 'c64524', '8e251d', 'ff5000', 'ed7614', 'ffa214', 'ffc825',
      'ffeb57', 'd3fc7e', '99e65f', '5ac54f', '33984b', '1e6f50', '134c4c', '0c2e44',
      '00396d', '0069aa', '0098dc', '00cdf9', '0cf1ff', '94fdff', 'fdd2ed', 'f389f5',
      'db3ffd', '7a09fa', '3003d9', '0c0293', '03193f', '3b1443', '622461', '93388f',
      'ca52c9', 'c85086', 'f68187', 'f5555d', 'ea323c', 'c42430', '891e2b', '571c27'
    )
  },
  {
    id: 'resurrect',
    nome: 'Resurrect 64',
    cores: cores(
      '2e222f', '3e3546', '625565', '966c6c', 'ab947a', '694f62', '7f708a', '9babb2',
      'c7dcd0', 'ffffff', '6e2727', 'b33831', 'ea4f36', 'f57d4a', 'ae2334', 'e83b3b',
      'fb6b1d', 'f79617', 'f9c22b', '7a3045', '9e4539', 'cd683d', 'e6904e', 'fbb954',
      '4c3e24', '676633', 'a2a947', 'd5e04b', 'fbff86', '165a4c', '239063', '1ebc73',
      '91db69', 'cddf6c', '313638', '374e4a', '547e64', '92a984', 'b2ba90', '0b5e65',
      '0b8a8f', '0eaf9b', '30e1b9', '8ff8e2', '323353', '484a77', '4d65b4', '4d9be6',
      '8fd3ff', '45293f', '6b3e75', '905ea9', 'a884f3', 'eaaded', '753c54', 'a24b6f',
      'cf657f', 'ed8099', '831c5d', 'c32454', 'f04f78', 'f68181', 'fca790', 'fdcbb0'
    )
  },
  {
    id: 'aap64',
    nome: 'AAP-64',
    cores: cores(
      '060608', '141013', '3b1725', '73172d', 'b4202a', 'df3e23', 'fa6a0a', 'f9a31b',
      'ffd541', 'fffc40', 'd6f264', '9cdb43', '59c135', '14a02e', '1a7a3e', '24523b',
      '122020', '143464', '285cc4', '249fde', '20d6c7', 'a6fcdb', 'ffffff', 'fef3c0',
      'fad6b8', 'f5a097', 'e86a73', 'bc4a9b', '793a80', '403353', '242234', '221c1a',
      '322b28', '71413b', 'bb7547', 'dba463', 'f4d29c', 'dae0ea', 'b3b9d1', '8b93af',
      '6d758d', '4a5462', '333941', '422433', '5b3138', '8e5252', 'ba756a', 'e9b5a3',
      'e3e6ff', 'b9bffb', '849be4', '588dbe', '477d85', '23674e', '328464', '5daf8d',
      '92dcba', 'cdf7e2', 'e4d2aa', 'c7b08b', 'a08662', '796755', '5a4e44', '423934'
    )
  },
  {
    id: 'apollo',
    nome: 'Apollo',
    cores: cores(
      '172038', '253a5e', '3c5e8b', '4f8fba', '73bed3', 'a4dddb', '19332d', '25562e',
      '468232', '75a743', 'a8ca58', 'd0da91', '4d2b32', '7a4841', 'ad7757', 'c09473',
      'd7b594', 'e7d5b3', '341c27', '602c2c', '884b2b', 'be772b', 'de9e41', 'e8c170',
      '241527', '411d31', '752438', 'a53030', 'cf573c', 'da863e', '1e1d39', '402751',
      '7a367b', 'a23e8c', 'c65197', 'df84a5', '090a14', '10141f', '151d28', '202e37',
      '394a50', '577277', '819796', 'a8b5b2', 'c7cfcc', 'ebede9'
    )
  },
  {
    id: 'journey',
    nome: 'Journey',
    cores: cores(
      '050914', '110524', '3b063a', '691749', '9c3247', 'd46453', 'f5a15d', 'ffcf8e',
      'ff7a7d', 'ff417d', 'd61a88', '94007a', '42004e', '220029', '100726', '25082c',
      '3d1132', '73263d', 'bd4035', 'ed7b39', 'ffb84a', 'fff540', 'c6d831', '77b02a',
      '429058', '2c645e', '153c4a', '052137', '0e0421', '0c0b42', '032769', '144491',
      '488bd4', '78d7ff', 'b0fff1', 'faffff', 'c7d4e1', '928fb8', '5b537d', '392946',
      '24142c', '0e0f2c', '132243', '1a466b', '10908e', '28c074', '3dff6e', 'f8ffb8',
      'f0c297', 'cf968c', '8f5765', '52294b', '0f022e', '35003b', '64004c', '9b0e3e',
      'd41e3c', 'ed4c40', 'ff9757', 'd4662f', '9c341a', '691b22', '450c28', '2d002e'
    )
  },
  {
    id: 'arne16',
    nome: 'Arne 16',
    cores: cores(
      '000000', '493c2b', 'be2633', 'e06f8b', '9d9d9d', 'a46422', 'eb8931', 'f7e26b',
      'ffffff', '1b2632', '2f484e', '44891a', 'a3ce27', '005784', '31a2f2', 'b2dcef'
    )
  },
  {
    id: 'vinik24',
    nome: 'Vinik24',
    cores: cores(
      '000000', '6f6776', '9a9a97', 'c5ccb8', '8b5580', 'c38890', 'a593a5', '666092',
      '9a4f50', 'c28d75', '7ca1c0', '416aa3', '8d6268', 'be955c', '68aca9', '387080',
      '6e6962', '93a167', '6eaa78', '557064', '9d9f7f', '7e9e99', '5d6872', '433455'
    )
  },
  {
    id: 'oil6',
    nome: 'Oil 6',
    cores: cores('fbf5ef', 'f2d3ab', 'c69fa5', '8b6d9c', '494d7e', '272744')
  },
  {
    id: 'slso8',
    nome: 'SLSO8',
    cores: cores('0d2b45', '203c56', '544e68', '8d697a', 'd08159', 'ffaa5e', 'ffd4a3', 'ffecd6')
  },
  {
    id: 'nyx8',
    nome: 'NYX8',
    cores: cores('08141e', '0f2a3f', '20394f', 'f6d6bd', 'c3a38a', '997577', '816271', '4e495f')
  },
  {
    id: 'ice16',
    nome: 'Ice Cream 16',
    cores: cores(
      '7c3f58', 'eb6b6f', 'f2a65e', 'ecf06e', '8ae070', '5bbf8e', '4f8fba', '6863a9',
      'a55e9b', 'e07ea4', 'f2a7c8', 'f7d6e0', 'f5f5f5', 'd4d4d4', '8a8a8a', '3a3a3a'
    )
  },
  {
    id: 'pastel',
    nome: 'Pastel',
    cores: cores(
      '2b1e3a', '5c3d6e', '8e6ba8', 'c4a8d8', 'f2d7ee', 'ffb3c7', 'ff8fab', 'ff5d8f',
      'ffa07a', 'ffd6a5', 'fdffb6', 'caffbf', '9bf6ff', 'a0c4ff', 'bdb2ff', 'ffffff'
    )
  },
  {
    id: 'kawaii',
    nome: 'Kawaii',
    cores: cores(
      '2a1633', '5c2a5a', 'ff6ad5', 'ff9cee', 'ffd6f3', 'ffffff', 'b8f2e6', 'aed9e0',
      '5fa8d3', '7b68ee', 'ffe66d', 'ff9f1c', 'ff6b6b', 'c9184a', '6a994e', '386641'
    )
  },
  {
    id: 'gameboy',
    nome: 'Game Boy',
    cores: cores('0f380f', '306230', '8bac0f', '9bbc0f')
  },
  {
    id: 'gameboypocket',
    nome: 'Game Boy Pocket',
    cores: cores('000000', '545454', 'a9a9a9', 'ffffff')
  },
  {
    id: 'c64',
    nome: 'Commodore 64',
    cores: cores(
      '000000', 'ffffff', '9f4e44', '6abfc6', 'a057a3', '5cab5e', '50459b', 'c9d487',
      'a1683c', '6d5412', 'cb7e75', '626262', '898989', '9ae29b', '887ecb', 'adadad'
    )
  },
  {
    id: 'nes',
    nome: 'NES',
    cores: cores(
      '000000', 'fcfcfc', 'f8f8f8', 'bcbcbc', '7c7c7c', 'a4e4fc', '3cbcfc', '0078f8',
      '0000fc', 'b8b8f8', '6888fc', '0058f8', '0000bc', 'd8b8f8', '9878f8', '6844fc',
      '4428bc', 'f8b8f8', 'f878f8', 'd800cc', '940084', 'f8a4c0', 'f85898', 'e40058',
      'a80020', 'f0d0b0', 'f87858', 'f83800', 'a81000', 'fce0a8', 'fca044', 'e45c10',
      '881400', 'f8d878', 'f8b800', 'ac7c00', '503000', 'd8f878', 'b8f818', '00b800',
      '007800', 'b8f8b8', '58d854', '00a800', '006800', 'b8f8d8', '58f898', '00a844',
      '005800', '00fcfc', '00e8d8', '008888', '004058'
    )
  },
  {
    id: 'cga',
    nome: 'CGA',
    cores: cores('000000', '55ffff', 'ff55ff', 'ffffff')
  },
  {
    id: 'zxspectrum',
    nome: 'ZX Spectrum',
    cores: cores(
      '000000', '0000d8', '0000ff', 'd80000', 'ff0000', 'd800d8', 'ff00ff', '00d800',
      '00ff00', '00d8d8', '00ffff', 'd8d800', 'ffff00', 'd8d8d8', 'ffffff'
    )
  },
  {
    id: 'masterystem',
    nome: 'Master System',
    cores: cores(
      '000000', '550000', 'aa0000', 'ff0000', '005500', '555500', 'aa5500', 'ff5500',
      '00aa00', '55aa00', 'aaaa00', 'ffaa00', '00ff00', '55ff00', 'aaff00', 'ffff00',
      '000055', '550055', 'aa0055', 'ff0055', '005555', '555555', 'aa5555', 'ff5555',
      '00aa55', '55aa55', 'aaaa55', 'ffaa55', '00ff55', '55ff55', 'aaff55', 'ffff55',
      '0000aa', '5500aa', 'aa00aa', 'ff00aa', '0055aa', '5555aa', 'aa55aa', 'ff55aa',
      '00aaaa', '55aaaa', 'aaaaaa', 'ffaaaa', '00ffaa', '55ffaa', 'aaffaa', 'ffffaa',
      '0000ff', '5500ff', 'aa00ff', 'ff00ff', '0055ff', '5555ff', 'aa55ff', 'ff55ff',
      '00aaff', '55aaff', 'aaaaff', 'ffaaff', '00ffff', '55ffff', 'aaffff', 'ffffff'
    )
  },
  {
    id: 'monochrome',
    nome: 'Monochrome',
    cores: cores('0d0d0d', '1a1a1a', '333333', '4d4d4d', '666666', '808080', '999999', 'b3b3b3', 'cccccc', 'e6e6e6', 'ffffff')
  },
  {
    id: 'sepia',
    nome: 'Sépia',
    cores: cores('1a120b', '3b2a1a', '5c4030', '7d5640', '9e6f4e', 'bf8a5e', 'd4a574', 'e8c49a', 'f2dfc4', 'fff8ef')
  },
  {
    id: 'vaporwave',
    nome: 'Vaporwave',
    cores: cores(
      '0b0b2b', '2d1b4e', '5b2a8a', 'ff71ce', '01cdfe', '05ffa1', 'b967ff', 'fffb96',
      'ff9cee', '7afdff', 'ffffff', 'ff6ad5', 'c774e8', '4d9de0', '21094e', '511845'
    )
  },
  {
    id: 'sunset',
    nome: 'Pôr do Sol',
    cores: cores(
      '1b0a28', '4a1942', '8b1e3f', 'c73e1d', 'e57a44', 'f4a261', 'e9c46a', 'f4d35e',
      'fff3b0', 'fefae0', '2a9d8f', '264653', 'e76f51', 'f4a3a8', '9b2226', '370617'
    )
  },
  {
    id: 'ocean',
    nome: 'Oceano',
    cores: cores(
      '03045e', '023e8a', '0077b6', '0096c7', '00b4d8', '48cae4', '90e0ef', 'ade8f4',
      'caf0f8', 'ffffff', '012a4a', '013a63', '01497c', '014f86', '2a6f97', '468faf'
    )
  },
  {
    id: 'forest',
    nome: 'Floresta',
    cores: cores(
      '081c15', '1b4332', '2d6a4f', '40916c', '52b788', '74c69d', '95d5b2', 'b7e4c7',
      'd8f3dc', 'f1faee', '344e41', '3a5a40', '588157', 'a3b18a', 'dad7cd', '582f0e'
    )
  },
  {
    id: 'candy',
    nome: 'Candy',
    cores: cores(
      'ff0a54', 'ff477e', 'ff5c8a', 'ff7096', 'ff85a1', 'ff99ac', 'fbb1bd', 'f9bec7',
      'f7cad0', 'fae0e4', 'ffd6ff', 'e7c6ff', 'c8b6ff', 'b8c0ff', 'bbd0ff', '2b2d42'
    )
  },
  {
    id: 'firewatch',
    nome: 'Fogo',
    cores: cores(
      '1a1423', '3d0c11', '6b0f1a', '9b1d20', 'c44536', 'e07a5f', 'f2cc8f', 'f4f1de',
      '81b29a', '3d405b', 'e36414', 'fb8500', 'ffb703', 'ffd166', 'ef476f', '240046'
    )
  },
  {
    id: 'midnight',
    nome: 'Meia-noite',
    cores: cores(
      '0a0a12', '12122a', '1b1b3a', '2a2a5a', '3d3d7a', '5c5c9e', '7a7ac2', '9d9de0',
      'c5c5f5', 'ebebfd', 'ff4d6d', 'ff8fa3', 'ffb3c1', 'c77dff', '9b5de5', '4cc9f0'
    )
  },
  {
    id: 'earth',
    nome: 'Terra',
    cores: cores(
      '1c1410', '3d2914', '5c4033', '7f5539', '9c6644', 'b08968', 'ddb892', 'e6ccb2',
      'ede0d4', 'fff8f0', '582f0e', '7f4f24', '936639', 'a68a64', 'b6ad90', 'c2c5aa'
    )
  },
  {
    id: 'neon',
    nome: 'Neon',
    cores: cores(
      '0a0a0a', '1a1a2e', 'ff0080', 'ff00ff', '8000ff', '00ffff', '00ff80', '80ff00',
      'ffff00', 'ff8000', 'ff0040', '40ffff', 'ffffff', 'ff66cc', '66ffcc', 'ccff66'
    )
  },
  {
    id: 'bloody',
    nome: 'Sangria',
    cores: cores(
      '0d0000', '1a0505', '3b0a0a', '5c1010', '8b1a1a', 'b22222', 'dc143c', 'ff2e4d',
      'ff6b81', 'ffb3c1', 'fff0f3', '4a0e0e', '6b1414', '2f0000', 'c9184a', 'ff4d6d'
    )
  },
  {
    id: 'lavender',
    nome: 'Lavanda',
    cores: cores(
      '1b1028', '2d1b4e', '4a2c7a', '6b4a9e', '8e6bc4', 'b08fd9', 'd4b8ef', 'ebe0f8',
      'ffffff', 'f3e8ff', 'c4b5fd', 'a78bfa', '8b5cf6', '7c3aed', '5b21b6', 'ff9cee'
    )
  },
  {
    id: 'mint',
    nome: 'Menta',
    cores: cores(
      '042f2e', '134e4a', '0f766e', '0d9488', '14b8a6', '2dd4bf', '5eead4', '99f6e4',
      'ccfbf1', 'f0fdfa', '064e3b', '047857', '10b981', '34d399', '6ee7b7', 'a7f3d0'
    )
  },
  {
    id: 'peach',
    nome: 'Pêssego',
    cores: cores(
      '2b1611', '4a251a', '7a3b28', 'a85a3a', 'd4784a', 'e89b6a', 'f2b88a', 'f8d0aa',
      'fce8ca', 'fff8f0', 'ff8fab', 'ffb3c6', 'ffe5ec', 'fb6f92', 'c9184a', '800f2f'
    )
  },
  {
    id: 'ink',
    nome: 'Tinta',
    cores: cores(
      '0b0f19', '151b2b', '1f2a40', '2e3d5c', '4a5f82', '6b82a6', '93a8c4', 'c0d0e0',
      'e8eef5', 'ffffff', 'd64045', 'e9c46a', '2a9d8f', '264653', 'e76f51', 'f4a261'
    )
  },
  {
    id: 'rainbow',
    nome: 'Arco-íris',
    cores: cores(
      '000000', 'ffffff', 'ff0000', 'ff7f00', 'ffff00', '00ff00', '0000ff', '4b0082',
      '9400d3', 'ff69b4', '00ffff', 'ff1493', '7fff00', '1e90ff', 'ffa500', '8b0000'
    )
  },
  {
    id: 'fantasy',
    nome: 'Fantasia',
    cores: cores(
      '1a0b2e', '2d1b4e', '5b2a8a', '7b4bb0', 'a67cc8', 'd4b5e8', 'fff0f5', 'ffd700',
      'ff8c42', 'e63946', '2a9d8f', '1d3557', '457b9d', 'a8dadc', 'f1faee', '6d597a'
    )
  },
  {
    id: 'soft16',
    nome: 'Soft 16',
    cores: cores(
      '2b2135', '4a3b5c', '7a658f', 'b39bc7', 'e8d5f2', 'ffc2d4', 'ff9ebb', 'ff7aa2',
      'ffb4a2', 'ffd6a5', 'fdffb6', 'caffbf', '9bf6ff', 'a0c4ff', 'bdb2ff', 'fffffc'
    )
  },
  {
    id: 'hues',
    nome: 'Hues',
    cores: cores(
      '1a1a2e', '16213e', '0f3460', 'e94560', 'ff6b6b', 'feca57', '48dbfb', '1dd1a1',
      '5f27cd', '341f97', 'ee5a24', 'f368e0', '00d2d3', '54a0ff', 'c8d6e5', 'ffffff'
    )
  }
];
