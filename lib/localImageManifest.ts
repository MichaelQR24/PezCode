export type LocalImageVariant = 'hero' | 'card' | 'mini';

export interface LocalImageEntry {
  speciesId: string;
  cloudinaryPublicId: string;
  available: boolean;
  sourceHash?: string;
  variants: Record<LocalImageVariant, string>;
}

// Derived from scripts/fish-data-backup.json. Public IDs are lowercase,
// with the Cloudinary version and file extension removed.
const speciesPublicIds = {
  'ancistrus': 'pezancistrus_h9u5pu',
  'barbo-tigre': 'pezbarbo_tigre_nqjq32',
  'barbo-tigre-albino': 'pez_barbo_tigre_albino-gold_ymhxe3',
  'barbo-tigre-glofish': 'pez_barbo_tigre_glofish_jewsx6',
  'barbo-tigre-verde': 'pez_barbo_tigre_verde_zgqkow',
  'betta-crowntail': 'pez_betta_crowntail_cola_de_corona_jgqmor',
  'betta-dumbo': 'pez_betta_dumbo_-_elephant_ear_gxdmjh',
  'betta-halfmoon': 'pez_betta_halfmoon_media_luna_q5gvir',
  'betta-plakat': 'pez_betta_plakat_pk_fphlau',
  'betta': 'pezbetta_blvsvx',
  'molly-negro': 'pez_black_molly_jahorn',
  'chupa-algas-chino': 'pez_chupa_algas_chino_cae_fgiuyp',
  'ciclido-limon-white': 'pez_c%c3%adclido_blanco_white_lab_mizxom',
  'ciclido-limon': 'pez_c%c3%adclido_lim%c3%b3n_pp0xjb',
  'cory': 'pez_coridora_q9muy7',
  'corydoras-panda': 'pez_corydoras_panda_ticwvz',
  'corydoras-pimienta': 'pez_corydoras_pimienta_vwe5tf',
  'corydoras-sterbai': 'pez_corydoras_sterbai_haq10b',
  'escalar-azul': 'pez_escalar_azul_philippine_blue_puyc4q',
  'falso-zorro-volador': 'pez_falso_zorro_volador_epalzeorhynchos_kalopterus_qkozqx',
  'gamba-blue-velvet': 'pez_gamba_blue_velvet_cfb64i',
  'cherry': 'gamba_red_cherry_d124pp',
  'gamba-red-fire': 'pez_gamba_red_fire_-_painted_fire_red_neocaridina_davidi_var._fire_red_qylxoa',
  'goldfish': 'pezgoldfish_lem4yf',
  'goldfish-fantail': 'pez_goldfish_fantail_carassius_auratus_var._fantail_mprj8v',
  'goldfish-ranchu': 'pez_goldfish_ranchu_hgdxnq',
  'goldfish-telescopio': 'pez_goldfish_telescopio_black_moor_carassius_auratus_var._telescopio_fxr7ji',
  'gourami-perla': 'pez_gourami_perla_f6qkb7',
  'guppy': 'pezguppy_kbotgb',
  'guppy-endler': 'pez_guppy_endler_poecilia_wingei_poecilia_wingei_h%c3%adbridos_zhopas',
  'guppy-mosaico': 'pez_guppy_mosaico_poecilia_reticulata_var._mosaic_ujb6ta',
  'killi-payaso': 'pezkilli_payaso_rcu78o',
  'locha-kuhli-negra': 'pez_kuhli_negra_chocolate_pangio_oblonga_tm5d3m',
  'kuhli': 'pezlocha_kuhli_s8kytx',
  'molly': 'pezmolly_vj4u02',
  'otocinclus': 'pez_otocinclus_nageke',
  'otocinclus-zebra': 'pez_otocinclus_zebra_otocinclus_cocama_z3l4nc',
  'escalar': 'pez_%c3%81ngel_-_escalar_yvoawr',
  'zebra': 'pezcebra_nqosmf',
  'cebra-glofish': 'pez_pez_cebra_glofish_danio_rerio_var._glofish_yyytpe',
  'swordtail': 'pez_cola_de_espada_hlbzkv',
  'disco': 'pezdisco_nlgttf',
  'disco-pigeon-blood': 'pez_pez_disco_pigeon_blood_dko79r',
  'disco-turquesa': 'pez_pez_disco_turquesa_oubffa',
  'escalar-marmol': 'pez_pez_escalar_m%c3%a1rmol_pterophyllum_scalare_var._marble_cwgiiu',
  'espada-kohaku': 'pez_pez_espada_kohaku_koi_xiphophorus_hellerii_var._kohaku_qz6nur',
  'pez-hacha': 'pez_hacha_lene9i',
  'oscar': 'pezoscar_gic9ye',
  'oscar-albino': 'pez_pez_%c3%93scar_albino_lutino_nphli7',
  'oscar-tigre': 'pez_oscar_tigre_xc9sgw',
  'platy': 'pezplaty_sohkt7',
  'platy-mickey-mouse': 'pez_platy_mickey_mouse_ggafkq',
  'platy-sunset': 'pez_platy_sunset_marigold_b1clbk',
  'ramirezi': 'pezciclidoramierez_zurpto',
  'ramirezi-balon': 'pez_ramirezi_bal%c3%b3n_mikrogeophagus_ramirezi_var._balloon_hhsjfa',
  'ramirezi-electric-blue': 'pez_ramirezi_electric_blue_jnsgdv',
  'ramirezi-golden': 'pez_ramirezi_golden_wlnssi',
  'ramirezi-black': 'pez_ramirezi_negro_qenj0m',
  'arlequin': 'pezrasbora_arlequ%c3%adn_oor85i',
  'arlequin-negro': 'pez_rasbora_arlequ%c3%adn_negra_p%c3%barpura_uq67xb',
  'borrachito': 'peztetraborrachito_dvhvi0',
  'borrachito-verdadero': 'pez_tetra_borrachito_verdadero_hemigrammus_bleheri_u5sqem',
  'neon-tetra': 'peztetraneon_jzxfv0',
  'tetra-neon-diamante': 'pez_tetra_ne%c3%b3n_diamante_gwxxhb',
  'neon-verde': 'pez_tetra_ne%c3%b3n_verde_u2o7uv',
  'sae': 'pez_zorro_volador_siam%c3%a9s_bsrsla',
};

export const LOCAL_IMAGE_MANIFEST: Record<string, LocalImageEntry> = Object.fromEntries(
  Object.entries(speciesPublicIds).map(([speciesId, cloudinaryPublicId]) => [
    speciesId,
    {
      speciesId,
      cloudinaryPublicId,
      available: false,
      variants: {
        hero: `/images/species/${speciesId}-hero.webp`,
        card: `/images/species/${speciesId}-card.webp`,
        mini: `/images/species/${speciesId}-mini.webp`,
      },
    },
  ])
);

export const PUBLIC_ID_TO_SPECIES_ID: Record<string, string> = Object.fromEntries(
  Object.entries(LOCAL_IMAGE_MANIFEST).map(([speciesId, entry]) => [
    entry.cloudinaryPublicId,
    speciesId,
  ])
);
