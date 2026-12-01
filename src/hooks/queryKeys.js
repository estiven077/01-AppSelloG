// Archivo: src/hooks/queryKeys.js

export const queryKeys = {
  me: ['me'],
  emergencyPhone: ['settings', 'emergency-phone'],
  pets: {
    public: ['pets'],
    foundation: ['foundation', 'pets'],
    admin: ['admin', 'pets'],
  },
  denunciations: {
    feed: ['denunciations'],
    mine: ['denunciations', 'mine'],
    admin: ['admin', 'denunciations'],
  },
  applications: {
    mine: ['adoption-applications', 'mine'],
    foundation: ['foundation', 'adoption-applications'],
  },
  admin: {
    stats: ['admin', 'stats'],
    civiles: ['admin', 'users', 'civiles'],
    administradores: ['admin', 'users', 'administradores'],
    foundations: ['admin', 'foundations'],
    settings: ['admin', 'settings'],
  },
};
