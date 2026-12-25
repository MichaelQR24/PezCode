/**
 * Manifiesto centralizado de imágenes estáticas locales de especies (Cloudflare Pages).
 * Actualizado automáticamente por `scripts/optimize-species-images.js`.
 * Solo marca `available: true` cuando las 3 variantes WebP verificadas existen en `public/images/species/`.
 */

export type LocalImageVariant = 'hero' | 'card' | 'mini';

export interface LocalImageEntry {
  speciesId: string;
  cloudinaryPublicId: string;
  available: boolean;
  sourceHash?: string;
  /** Creada con IA: el sitio debe indicarlo y nunca llamarla fotografía. */
  aiGenerated?: boolean;
  variants: Record<LocalImageVariant, string>;
}

export const LOCAL_IMAGE_MANIFEST: Record<string, LocalImageEntry> = {
  'ancistrus': {
    speciesId: 'ancistrus',
    cloudinaryPublicId: 'pezancistrus_h9u5pu',
    available: true,
    sourceHash: 'b7ed27e880906e4b18af10c243280cc58d12bd517d533b59fc62df83d1f68211',
    aiGenerated: true,
    variants: {
      hero: '/images/species/ancistrus-hero.webp',
      card: '/images/species/ancistrus-card.webp',
      mini: '/images/species/ancistrus-mini.webp',
    },
  },
  'arlequin': {
    speciesId: 'arlequin',
    cloudinaryPublicId: 'pezrasbora_arlequ%c3%adn_oor85i',
    available: true,
    sourceHash: 'b3d222c154487cdc40c64e01b58f6815950f114f9b57dcd4267b027b3d91d304',
    aiGenerated: true,
    variants: {
      hero: '/images/species/arlequin-hero.webp',
      card: '/images/species/arlequin-card.webp',
      mini: '/images/species/arlequin-mini.webp',
    },
  },
  'arlequin-negro': {
    speciesId: 'arlequin-negro',
    cloudinaryPublicId: 'pez_rasbora_arlequ%c3%adn_negra_p%c3%barpura_uq67xb',
    available: false,
    variants: {
      hero: '/images/species/arlequin-negro-hero.webp',
      card: '/images/species/arlequin-negro-card.webp',
      mini: '/images/species/arlequin-negro-mini.webp',
    },
  },
  'barbo-tigre': {
    speciesId: 'barbo-tigre',
    cloudinaryPublicId: 'pezbarbo_tigre_nqjq32',
    available: true,
    sourceHash: '7d3b62f1745702a21f49ea26e680e4baf7b8ed7a82e58e05323e956125f5594a',
    aiGenerated: true,
    variants: {
      hero: '/images/species/barbo-tigre-hero.webp',
      card: '/images/species/barbo-tigre-card.webp',
      mini: '/images/species/barbo-tigre-mini.webp',
    },
  },
  'barbo-tigre-albino': {
    speciesId: 'barbo-tigre-albino',
    cloudinaryPublicId: 'pez_barbo_tigre_albino-gold_ymhxe3',
    available: false,
    variants: {
      hero: '/images/species/barbo-tigre-albino-hero.webp',
      card: '/images/species/barbo-tigre-albino-card.webp',
      mini: '/images/species/barbo-tigre-albino-mini.webp',
    },
  },
  'barbo-tigre-glofish': {
    speciesId: 'barbo-tigre-glofish',
    cloudinaryPublicId: 'pez_barbo_tigre_glofish_jewsx6',
    available: false,
    variants: {
      hero: '/images/species/barbo-tigre-glofish-hero.webp',
      card: '/images/species/barbo-tigre-glofish-card.webp',
      mini: '/images/species/barbo-tigre-glofish-mini.webp',
    },
  },
  'barbo-tigre-verde': {
    speciesId: 'barbo-tigre-verde',
    cloudinaryPublicId: 'pez_barbo_tigre_verde_zgqkow',
    available: false,
    variants: {
      hero: '/images/species/barbo-tigre-verde-hero.webp',
      card: '/images/species/barbo-tigre-verde-card.webp',
      mini: '/images/species/barbo-tigre-verde-mini.webp',
    },
  },
  'betta': {
    speciesId: 'betta',
    cloudinaryPublicId: 'pezbetta_blvsvx',
    available: true,
    sourceHash: '1b6980b2e19a63f854fb3981362f57677f622fd376d7117f1fa790f1d0d03c58',
    aiGenerated: true,
    variants: {
      hero: '/images/species/betta-hero.webp',
      card: '/images/species/betta-card.webp',
      mini: '/images/species/betta-mini.webp',
    },
  },
  'betta-crowntail': {
    speciesId: 'betta-crowntail',
    cloudinaryPublicId: 'pez_betta_crowntail_cola_de_corona_jgqmor',
    available: false,
    variants: {
      hero: '/images/species/betta-crowntail-hero.webp',
      card: '/images/species/betta-crowntail-card.webp',
      mini: '/images/species/betta-crowntail-mini.webp',
    },
  },
  'betta-dumbo': {
    speciesId: 'betta-dumbo',
    cloudinaryPublicId: 'pez_betta_dumbo_-_elephant_ear_gxdmjh',
    available: false,
    variants: {
      hero: '/images/species/betta-dumbo-hero.webp',
      card: '/images/species/betta-dumbo-card.webp',
      mini: '/images/species/betta-dumbo-mini.webp',
    },
  },
  'betta-halfmoon': {
    speciesId: 'betta-halfmoon',
    cloudinaryPublicId: 'pez_betta_halfmoon_media_luna_q5gvir',
    available: false,
    variants: {
      hero: '/images/species/betta-halfmoon-hero.webp',
      card: '/images/species/betta-halfmoon-card.webp',
      mini: '/images/species/betta-halfmoon-mini.webp',
    },
  },
  'betta-plakat': {
    speciesId: 'betta-plakat',
    cloudinaryPublicId: 'pez_betta_plakat_pk_fphlau',
    available: false,
    variants: {
      hero: '/images/species/betta-plakat-hero.webp',
      card: '/images/species/betta-plakat-card.webp',
      mini: '/images/species/betta-plakat-mini.webp',
    },
  },
  'borrachito': {
    speciesId: 'borrachito',
    cloudinaryPublicId: 'peztetraborrachito_dvhvi0',
    available: true,
    sourceHash: '1762cfc225eadb9d40b6caad037fc59f807aa4a4acd4ffc4e7e94f18cd5364b7',
    aiGenerated: true,
    variants: {
      hero: '/images/species/borrachito-hero.webp',
      card: '/images/species/borrachito-card.webp',
      mini: '/images/species/borrachito-mini.webp',
    },
  },
  'borrachito-verdadero': {
    speciesId: 'borrachito-verdadero',
    cloudinaryPublicId: 'pez_tetra_borrachito_verdadero_hemigrammus_bleheri_u5sqem',
    available: true,
    sourceHash: '0aa42234c604677189895053e68ee4b178d1a448b24cde053a2684743c4bcd1f',
    aiGenerated: true,
    variants: {
      hero: '/images/species/borrachito-verdadero-hero.webp',
      card: '/images/species/borrachito-verdadero-card.webp',
      mini: '/images/species/borrachito-verdadero-mini.webp',
    },
  },
  'cebra-glofish': {
    speciesId: 'cebra-glofish',
    cloudinaryPublicId: 'pez_pez_cebra_glofish_danio_rerio_var._glofish_yyytpe',
    available: false,
    variants: {
      hero: '/images/species/cebra-glofish-hero.webp',
      card: '/images/species/cebra-glofish-card.webp',
      mini: '/images/species/cebra-glofish-mini.webp',
    },
  },
  'cherry': {
    speciesId: 'cherry',
    cloudinaryPublicId: 'gamba_red_cherry_d124pp',
    available: true,
    sourceHash: 'e980dabff3aa11f0e4f59b8f50cd796e7d9a38f8dd34c5cd31f043c8f5b97cf1',
    aiGenerated: true,
    variants: {
      hero: '/images/species/cherry-hero.webp',
      card: '/images/species/cherry-card.webp',
      mini: '/images/species/cherry-mini.webp',
    },
  },
  'chupa-algas-chino': {
    speciesId: 'chupa-algas-chino',
    cloudinaryPublicId: 'pez_chupa_algas_chino_cae_fgiuyp',
    available: true,
    sourceHash: '5978bef3fb32dcce48def56d8c1f17ae1296099ba60cd65cec2d3ddb603610aa',
    aiGenerated: true,
    variants: {
      hero: '/images/species/chupa-algas-chino-hero.webp',
      card: '/images/species/chupa-algas-chino-card.webp',
      mini: '/images/species/chupa-algas-chino-mini.webp',
    },
  },
  'ciclido-limon': {
    speciesId: 'ciclido-limon',
    cloudinaryPublicId: 'pez_c%c3%adclido_lim%c3%b3n_pp0xjb',
    available: true,
    sourceHash: '2b64c5c7754e5e7c90c6a1c6a73d124bbe03e3b7b99bc0a2c68a94dc5a865499',
    aiGenerated: true,
    variants: {
      hero: '/images/species/ciclido-limon-hero.webp',
      card: '/images/species/ciclido-limon-card.webp',
      mini: '/images/species/ciclido-limon-mini.webp',
    },
  },
  'ciclido-limon-white': {
    speciesId: 'ciclido-limon-white',
    cloudinaryPublicId: 'pez_c%c3%adclido_blanco_white_lab_mizxom',
    available: false,
    variants: {
      hero: '/images/species/ciclido-limon-white-hero.webp',
      card: '/images/species/ciclido-limon-white-card.webp',
      mini: '/images/species/ciclido-limon-white-mini.webp',
    },
  },
  'cory': {
    speciesId: 'cory',
    cloudinaryPublicId: 'pez_coridora_q9muy7',
    available: true,
    sourceHash: '04b2b78f10e5a3d69bcda042d46a7ac9eb6918596472d55ab54a40c6c47cd21d',
    aiGenerated: true,
    variants: {
      hero: '/images/species/cory-hero.webp',
      card: '/images/species/cory-card.webp',
      mini: '/images/species/cory-mini.webp',
    },
  },
  'corydoras-panda': {
    speciesId: 'corydoras-panda',
    cloudinaryPublicId: 'pez_corydoras_panda_ticwvz',
    available: true,
    sourceHash: '12795af1abc9edd27cc6d8989eab7ace515b1bef5878d027177d241c04c71c59',
    aiGenerated: true,
    variants: {
      hero: '/images/species/corydoras-panda-hero.webp',
      card: '/images/species/corydoras-panda-card.webp',
      mini: '/images/species/corydoras-panda-mini.webp',
    },
  },
  'corydoras-pimienta': {
    speciesId: 'corydoras-pimienta',
    cloudinaryPublicId: 'pez_corydoras_pimienta_vwe5tf',
    available: true,
    sourceHash: '17cd33e1fd046256c7159cd0a4a61f9e22693e075fc9e018750b8a610faed184',
    aiGenerated: true,
    variants: {
      hero: '/images/species/corydoras-pimienta-hero.webp',
      card: '/images/species/corydoras-pimienta-card.webp',
      mini: '/images/species/corydoras-pimienta-mini.webp',
    },
  },
  'corydoras-sterbai': {
    speciesId: 'corydoras-sterbai',
    cloudinaryPublicId: 'pez_corydoras_sterbai_haq10b',
    available: true,
    sourceHash: '477cb44eeb81f8c23c73df92b5536a5eee7a3d90e2cb80fbdc9ca067400ba1f7',
    aiGenerated: true,
    variants: {
      hero: '/images/species/corydoras-sterbai-hero.webp',
      card: '/images/species/corydoras-sterbai-card.webp',
      mini: '/images/species/corydoras-sterbai-mini.webp',
    },
  },
  'disco': {
    speciesId: 'disco',
    cloudinaryPublicId: 'pezdisco_nlgttf',
    available: true,
    sourceHash: 'ab34ffc8c4700ec3178e45fbcdd01788fce9d9c71bb585cd7fa3d669e89047d1',
    aiGenerated: true,
    variants: {
      hero: '/images/species/disco-hero.webp',
      card: '/images/species/disco-card.webp',
      mini: '/images/species/disco-mini.webp',
    },
  },
  'disco-pigeon-blood': {
    speciesId: 'disco-pigeon-blood',
    cloudinaryPublicId: 'pez_pez_disco_pigeon_blood_dko79r',
    available: false,
    variants: {
      hero: '/images/species/disco-pigeon-blood-hero.webp',
      card: '/images/species/disco-pigeon-blood-card.webp',
      mini: '/images/species/disco-pigeon-blood-mini.webp',
    },
  },
  'disco-turquesa': {
    speciesId: 'disco-turquesa',
    cloudinaryPublicId: 'pez_pez_disco_turquesa_oubffa',
    available: false,
    variants: {
      hero: '/images/species/disco-turquesa-hero.webp',
      card: '/images/species/disco-turquesa-card.webp',
      mini: '/images/species/disco-turquesa-mini.webp',
    },
  },
  'escalar': {
    speciesId: 'escalar',
    cloudinaryPublicId: 'pez_%c3%81ngel_-_escalar_yvoawr',
    available: true,
    sourceHash: '499620b07aac877c94d743dd399553eb99db7eec3d464b06ee74326809552dde',
    aiGenerated: true,
    variants: {
      hero: '/images/species/escalar-hero.webp',
      card: '/images/species/escalar-card.webp',
      mini: '/images/species/escalar-mini.webp',
    },
  },
  'escalar-azul': {
    speciesId: 'escalar-azul',
    cloudinaryPublicId: 'pez_escalar_azul_philippine_blue_puyc4q',
    available: false,
    variants: {
      hero: '/images/species/escalar-azul-hero.webp',
      card: '/images/species/escalar-azul-card.webp',
      mini: '/images/species/escalar-azul-mini.webp',
    },
  },
  'escalar-marmol': {
    speciesId: 'escalar-marmol',
    cloudinaryPublicId: 'pez_pez_escalar_m%c3%a1rmol_pterophyllum_scalare_var._marble_cwgiiu',
    available: false,
    variants: {
      hero: '/images/species/escalar-marmol-hero.webp',
      card: '/images/species/escalar-marmol-card.webp',
      mini: '/images/species/escalar-marmol-mini.webp',
    },
  },
  'espada-kohaku': {
    speciesId: 'espada-kohaku',
    cloudinaryPublicId: 'pez_pez_espada_kohaku_koi_xiphophorus_hellerii_var._kohaku_qz6nur',
    available: false,
    variants: {
      hero: '/images/species/espada-kohaku-hero.webp',
      card: '/images/species/espada-kohaku-card.webp',
      mini: '/images/species/espada-kohaku-mini.webp',
    },
  },
  'falso-zorro-volador': {
    speciesId: 'falso-zorro-volador',
    cloudinaryPublicId: 'pez_falso_zorro_volador_epalzeorhynchos_kalopterus_qkozqx',
    available: true,
    sourceHash: '029848514a3e0c0078ab80ded1efe81ab5685a056ceedc43d3f5e5c497aa78b7',
    aiGenerated: true,
    variants: {
      hero: '/images/species/falso-zorro-volador-hero.webp',
      card: '/images/species/falso-zorro-volador-card.webp',
      mini: '/images/species/falso-zorro-volador-mini.webp',
    },
  },
  'gamba-blue-velvet': {
    speciesId: 'gamba-blue-velvet',
    cloudinaryPublicId: 'pez_gamba_blue_velvet_cfb64i',
    available: false,
    variants: {
      hero: '/images/species/gamba-blue-velvet-hero.webp',
      card: '/images/species/gamba-blue-velvet-card.webp',
      mini: '/images/species/gamba-blue-velvet-mini.webp',
    },
  },
  'gamba-red-fire': {
    speciesId: 'gamba-red-fire',
    cloudinaryPublicId: 'pez_gamba_red_fire_-_painted_fire_red_neocaridina_davidi_var._fire_red_qylxoa',
    available: false,
    variants: {
      hero: '/images/species/gamba-red-fire-hero.webp',
      card: '/images/species/gamba-red-fire-card.webp',
      mini: '/images/species/gamba-red-fire-mini.webp',
    },
  },
  'goldfish': {
    speciesId: 'goldfish',
    cloudinaryPublicId: 'pezgoldfish_lem4yf',
    available: true,
    sourceHash: 'a60be1b89d7d0234eb9a921ca33823e008325a9b8081693e2c97e49ff04bea67',
    aiGenerated: true,
    variants: {
      hero: '/images/species/goldfish-hero.webp',
      card: '/images/species/goldfish-card.webp',
      mini: '/images/species/goldfish-mini.webp',
    },
  },
  'goldfish-fantail': {
    speciesId: 'goldfish-fantail',
    cloudinaryPublicId: 'pez_goldfish_fantail_carassius_auratus_var._fantail_mprj8v',
    available: false,
    variants: {
      hero: '/images/species/goldfish-fantail-hero.webp',
      card: '/images/species/goldfish-fantail-card.webp',
      mini: '/images/species/goldfish-fantail-mini.webp',
    },
  },
  'goldfish-ranchu': {
    speciesId: 'goldfish-ranchu',
    cloudinaryPublicId: 'pez_goldfish_ranchu_hgdxnq',
    available: false,
    variants: {
      hero: '/images/species/goldfish-ranchu-hero.webp',
      card: '/images/species/goldfish-ranchu-card.webp',
      mini: '/images/species/goldfish-ranchu-mini.webp',
    },
  },
  'goldfish-telescopio': {
    speciesId: 'goldfish-telescopio',
    cloudinaryPublicId: 'pez_goldfish_telescopio_black_moor_carassius_auratus_var._telescopio_fxr7ji',
    available: false,
    variants: {
      hero: '/images/species/goldfish-telescopio-hero.webp',
      card: '/images/species/goldfish-telescopio-card.webp',
      mini: '/images/species/goldfish-telescopio-mini.webp',
    },
  },
  'gourami-perla': {
    speciesId: 'gourami-perla',
    cloudinaryPublicId: 'pez_gourami_perla_f6qkb7',
    available: true,
    sourceHash: '855b89083895754eca5d0299f962ba0e68fb43fcdc8d6d05e4f347c065a0b534',
    aiGenerated: true,
    variants: {
      hero: '/images/species/gourami-perla-hero.webp',
      card: '/images/species/gourami-perla-card.webp',
      mini: '/images/species/gourami-perla-mini.webp',
    },
  },
  'guppy': {
    speciesId: 'guppy',
    cloudinaryPublicId: 'pezguppy_kbotgb',
    available: true,
    sourceHash: '82b29f5f15846fc959f4fcc1526adad5c12694806eb6fca2bb6e8a555384dfca',
    aiGenerated: true,
    variants: {
      hero: '/images/species/guppy-hero.webp',
      card: '/images/species/guppy-card.webp',
      mini: '/images/species/guppy-mini.webp',
    },
  },
  'guppy-endler': {
    speciesId: 'guppy-endler',
    cloudinaryPublicId: 'pez_guppy_endler_poecilia_wingei_poecilia_wingei_h%c3%adbridos_zhopas',
    available: true,
    sourceHash: '96781b433d97d4dca8fdbc3b5f360231b6153f7ecca27bbe8491ee5a0b005768',
    aiGenerated: true,
    variants: {
      hero: '/images/species/guppy-endler-hero.webp',
      card: '/images/species/guppy-endler-card.webp',
      mini: '/images/species/guppy-endler-mini.webp',
    },
  },
  'guppy-mosaico': {
    speciesId: 'guppy-mosaico',
    cloudinaryPublicId: 'pez_guppy_mosaico_poecilia_reticulata_var._mosaic_ujb6ta',
    available: false,
    variants: {
      hero: '/images/species/guppy-mosaico-hero.webp',
      card: '/images/species/guppy-mosaico-card.webp',
      mini: '/images/species/guppy-mosaico-mini.webp',
    },
  },
  'killi-payaso': {
    speciesId: 'killi-payaso',
    cloudinaryPublicId: 'pezkilli_payaso_rcu78o',
    available: true,
    sourceHash: '666c0e34a14215029c46ccd776da8346c78aefee2ecb51277169c6ac265fc78b',
    aiGenerated: true,
    variants: {
      hero: '/images/species/killi-payaso-hero.webp',
      card: '/images/species/killi-payaso-card.webp',
      mini: '/images/species/killi-payaso-mini.webp',
    },
  },
  'kuhli': {
    speciesId: 'kuhli',
    cloudinaryPublicId: 'pezlocha_kuhli_s8kytx',
    available: true,
    sourceHash: 'f0ba794b2bda8dc398b233e37ee08df8b0ae1baa7fd5c8e2e5f70ff9cf93a8e0',
    aiGenerated: true,
    variants: {
      hero: '/images/species/kuhli-hero.webp',
      card: '/images/species/kuhli-card.webp',
      mini: '/images/species/kuhli-mini.webp',
    },
  },
  'locha-kuhli-negra': {
    speciesId: 'locha-kuhli-negra',
    cloudinaryPublicId: 'pez_kuhli_negra_chocolate_pangio_oblonga_tm5d3m',
    available: true,
    sourceHash: '9e2eb25d7217268e9f1cc8a7154fcd19ebe9cf8080e9ad53842d92b32e79cc9d',
    aiGenerated: true,
    variants: {
      hero: '/images/species/locha-kuhli-negra-hero.webp',
      card: '/images/species/locha-kuhli-negra-card.webp',
      mini: '/images/species/locha-kuhli-negra-mini.webp',
    },
  },
  'molly': {
    speciesId: 'molly',
    cloudinaryPublicId: 'pezmolly_vj4u02',
    available: true,
    sourceHash: '605b3b9095406825ddf84c4c680a4b268b17086a5ae562dfff06eafff074c248',
    aiGenerated: true,
    variants: {
      hero: '/images/species/molly-hero.webp',
      card: '/images/species/molly-card.webp',
      mini: '/images/species/molly-mini.webp',
    },
  },
  'molly-negro': {
    speciesId: 'molly-negro',
    cloudinaryPublicId: 'pez_black_molly_jahorn',
    available: false,
    variants: {
      hero: '/images/species/molly-negro-hero.webp',
      card: '/images/species/molly-negro-card.webp',
      mini: '/images/species/molly-negro-mini.webp',
    },
  },
  'neon-tetra': {
    speciesId: 'neon-tetra',
    cloudinaryPublicId: 'peztetraneon_jzxfv0',
    available: true,
    sourceHash: 'b6d31c8e240e39143d1d68fecab627e818f5f496439e5ee5f3ad09e1e6c77ce8',
    aiGenerated: true,
    variants: {
      hero: '/images/species/neon-tetra-hero.webp',
      card: '/images/species/neon-tetra-card.webp',
      mini: '/images/species/neon-tetra-mini.webp',
    },
  },
  'neon-verde': {
    speciesId: 'neon-verde',
    cloudinaryPublicId: 'pez_tetra_ne%c3%b3n_verde_u2o7uv',
    available: false,
    variants: {
      hero: '/images/species/neon-verde-hero.webp',
      card: '/images/species/neon-verde-card.webp',
      mini: '/images/species/neon-verde-mini.webp',
    },
  },
  'oscar': {
    speciesId: 'oscar',
    cloudinaryPublicId: 'pezoscar_gic9ye',
    available: true,
    sourceHash: '43f01bd51e1ac51b159347f72f4ce52882d61c9e66c3e3e1b09327f243a928d4',
    aiGenerated: true,
    variants: {
      hero: '/images/species/oscar-hero.webp',
      card: '/images/species/oscar-card.webp',
      mini: '/images/species/oscar-mini.webp',
    },
  },
  'oscar-albino': {
    speciesId: 'oscar-albino',
    cloudinaryPublicId: 'pez_pez_%c3%93scar_albino_lutino_nphli7',
    available: false,
    variants: {
      hero: '/images/species/oscar-albino-hero.webp',
      card: '/images/species/oscar-albino-card.webp',
      mini: '/images/species/oscar-albino-mini.webp',
    },
  },
  'oscar-tigre': {
    speciesId: 'oscar-tigre',
    cloudinaryPublicId: 'pez_oscar_tigre_xc9sgw',
    available: false,
    variants: {
      hero: '/images/species/oscar-tigre-hero.webp',
      card: '/images/species/oscar-tigre-card.webp',
      mini: '/images/species/oscar-tigre-mini.webp',
    },
  },
  'otocinclus': {
    speciesId: 'otocinclus',
    cloudinaryPublicId: 'pez_otocinclus_nageke',
    available: true,
    sourceHash: '4f149ad87f298f1ef797f02fa205e5f48c52aab6ffea313696d9006970074804',
    aiGenerated: true,
    variants: {
      hero: '/images/species/otocinclus-hero.webp',
      card: '/images/species/otocinclus-card.webp',
      mini: '/images/species/otocinclus-mini.webp',
    },
  },
  'otocinclus-zebra': {
    speciesId: 'otocinclus-zebra',
    cloudinaryPublicId: 'pez_otocinclus_zebra_otocinclus_cocama_z3l4nc',
    available: true,
    sourceHash: '34b615095b6dce0ca6690f15b512dc0a852844a4e699966d423eb55c57a7cd99',
    aiGenerated: true,
    variants: {
      hero: '/images/species/otocinclus-zebra-hero.webp',
      card: '/images/species/otocinclus-zebra-card.webp',
      mini: '/images/species/otocinclus-zebra-mini.webp',
    },
  },
  'pez-hacha': {
    speciesId: 'pez-hacha',
    cloudinaryPublicId: 'pez_hacha_lene9i',
    available: true,
    sourceHash: 'a761e26f7766d176f93aa975cd98f6475f165694061e9c33c46e797f57568998',
    aiGenerated: true,
    variants: {
      hero: '/images/species/pez-hacha-hero.webp',
      card: '/images/species/pez-hacha-card.webp',
      mini: '/images/species/pez-hacha-mini.webp',
    },
  },
  'platy': {
    speciesId: 'platy',
    cloudinaryPublicId: 'pezplaty_sohkt7',
    available: true,
    sourceHash: '39e3c71c705549e56ca0993ae76c8e771f99943f93364cc00f33c5c5014a8678',
    aiGenerated: true,
    variants: {
      hero: '/images/species/platy-hero.webp',
      card: '/images/species/platy-card.webp',
      mini: '/images/species/platy-mini.webp',
    },
  },
  'platy-mickey-mouse': {
    speciesId: 'platy-mickey-mouse',
    cloudinaryPublicId: 'pez_platy_mickey_mouse_ggafkq',
    available: false,
    variants: {
      hero: '/images/species/platy-mickey-mouse-hero.webp',
      card: '/images/species/platy-mickey-mouse-card.webp',
      mini: '/images/species/platy-mickey-mouse-mini.webp',
    },
  },
  'platy-sunset': {
    speciesId: 'platy-sunset',
    cloudinaryPublicId: 'pez_platy_sunset_marigold_b1clbk',
    available: false,
    variants: {
      hero: '/images/species/platy-sunset-hero.webp',
      card: '/images/species/platy-sunset-card.webp',
      mini: '/images/species/platy-sunset-mini.webp',
    },
  },
  'ramirezi': {
    speciesId: 'ramirezi',
    cloudinaryPublicId: 'pezciclidoramierez_zurpto',
    available: true,
    sourceHash: 'b64bc82b4ad88c583adfe2b29757ea9e2fc8e7f935ad9ad7647c798b568176d6',
    aiGenerated: true,
    variants: {
      hero: '/images/species/ramirezi-hero.webp',
      card: '/images/species/ramirezi-card.webp',
      mini: '/images/species/ramirezi-mini.webp',
    },
  },
  'ramirezi-balon': {
    speciesId: 'ramirezi-balon',
    cloudinaryPublicId: 'pez_ramirezi_bal%c3%b3n_mikrogeophagus_ramirezi_var._balloon_hhsjfa',
    available: false,
    variants: {
      hero: '/images/species/ramirezi-balon-hero.webp',
      card: '/images/species/ramirezi-balon-card.webp',
      mini: '/images/species/ramirezi-balon-mini.webp',
    },
  },
  'ramirezi-black': {
    speciesId: 'ramirezi-black',
    cloudinaryPublicId: 'pez_ramirezi_negro_qenj0m',
    available: false,
    variants: {
      hero: '/images/species/ramirezi-black-hero.webp',
      card: '/images/species/ramirezi-black-card.webp',
      mini: '/images/species/ramirezi-black-mini.webp',
    },
  },
  'ramirezi-electric-blue': {
    speciesId: 'ramirezi-electric-blue',
    cloudinaryPublicId: 'pez_ramirezi_electric_blue_jnsgdv',
    available: false,
    variants: {
      hero: '/images/species/ramirezi-electric-blue-hero.webp',
      card: '/images/species/ramirezi-electric-blue-card.webp',
      mini: '/images/species/ramirezi-electric-blue-mini.webp',
    },
  },
  'ramirezi-golden': {
    speciesId: 'ramirezi-golden',
    cloudinaryPublicId: 'pez_ramirezi_golden_wlnssi',
    available: false,
    variants: {
      hero: '/images/species/ramirezi-golden-hero.webp',
      card: '/images/species/ramirezi-golden-card.webp',
      mini: '/images/species/ramirezi-golden-mini.webp',
    },
  },
  'sae': {
    speciesId: 'sae',
    cloudinaryPublicId: 'pez_zorro_volador_siam%c3%a9s_bsrsla',
    available: true,
    sourceHash: '9835090a57c804837471817b1a7bb77e0f77accfefa86fc3f8289c8e8bfc3d5b',
    aiGenerated: true,
    variants: {
      hero: '/images/species/sae-hero.webp',
      card: '/images/species/sae-card.webp',
      mini: '/images/species/sae-mini.webp',
    },
  },
  'swordtail': {
    speciesId: 'swordtail',
    cloudinaryPublicId: 'pez_cola_de_espada_hlbzkv',
    available: true,
    sourceHash: '1620e5c71aa210590a16b8783a479a78c82528e3c2b6ee84edd8d5eb467d8db1',
    aiGenerated: true,
    variants: {
      hero: '/images/species/swordtail-hero.webp',
      card: '/images/species/swordtail-card.webp',
      mini: '/images/species/swordtail-mini.webp',
    },
  },
  'tetra-neon-diamante': {
    speciesId: 'tetra-neon-diamante',
    cloudinaryPublicId: 'pez_tetra_ne%c3%b3n_diamante_gwxxhb',
    available: false,
    variants: {
      hero: '/images/species/tetra-neon-diamante-hero.webp',
      card: '/images/species/tetra-neon-diamante-card.webp',
      mini: '/images/species/tetra-neon-diamante-mini.webp',
    },
  },
  'zebra': {
    speciesId: 'zebra',
    cloudinaryPublicId: 'pezcebra_nqosmf',
    available: true,
    sourceHash: '5ab3c49ad01ea2c977ec6e75d048f5fc38542d57d97da04384fa23b5622d24a4',
    aiGenerated: true,
    variants: {
      hero: '/images/species/zebra-hero.webp',
      card: '/images/species/zebra-card.webp',
      mini: '/images/species/zebra-mini.webp',
    },
  },
};

export const PUBLIC_ID_TO_SPECIES_ID: Record<string, string> = Object.values(
  LOCAL_IMAGE_MANIFEST
).reduce<Record<string, string>>((acc, entry) => {
  if (entry.cloudinaryPublicId) {
    acc[entry.cloudinaryPublicId.toLowerCase()] = entry.speciesId;
  }
  return acc;
}, {});
