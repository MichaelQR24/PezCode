interface OwnerExperience {
  /** Palabras de Michael con la ortografía corregida. No añadir hechos que no haya contado. */
  story: readonly string[];
  /** Aclaración de la ficha, separada de su relato. */
  note: string;
  guide: { label: string; href: string };
}

/** Lo que Michael, creador de Pezcode, contó de los peces que ha criado. */
export const OWNER_EXPERIENCE: Readonly<Record<string, OwnerExperience>> = {
  guppy: {
    story: [
      'Empecé, como todos, con guppys. Los tenía en una pecera de 30 cm de largo, 27 de ancho y 35 cm de alto.',
      'Esos guppys se murieron al principio porque puse agua del caño. Los segundos sobrevivieron porque aprendí a guardar agua y luego colocarla, ya que no tenía cloro.',
      'Aprendí que ellos se reproducen solos y que colocar plantas ayudaba a que las crías sobrevivieran.',
    ],
    note: 'Guardar el agua elimina el cloro, pero no las cloraminas que usan algunas ciudades. Un acondicionador neutraliza los dos. Esa pecera tiene unos 28 litros; para empezar hoy recomendamos 40 o más.',
    guide: { label: 'Más sobre el agua del grifo', href: '/aprende/quimica' },
  },
};
