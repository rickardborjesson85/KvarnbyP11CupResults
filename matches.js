// Lägg till cupar och match-ID:n här.
// Namn hämtas automatiskt från API:et.
window.MATCH_CONFIG = {
  proxy: "https://young-shape-2ee8.rickardborjesson85.workers.dev",
  cups: [
    {
      name: "Lampe 2026",
      baseUrl: "https://lampechallenge.cupmanager.net/rest/results_api/call",
      tournamentId: 69211459,
      teamIds: [75495747, 75495740]  
    },
    {
      name: "GBG 2026",
      baseUrl: "https://basketballfestival.se/rest/results_api/call",
      tournamentId: 67783971,
      teamIds: [72862094, 72862090]  
    },
    {
      name: "Södertälje 2025",
      baseUrl: "https://sodertaljeopen.cupmanager.net/rest/results_api/call",
      tournamentId: 61818160,
      teamIds: [62378915, 62378911]
    },
    {
      name: "Lund 2026",
      baseUrl: "https://lundaspelenbasketball.cupmanager.net/rest/results_api/call",
      tournamentId: 62149226,
      teamIds: [71674277, 63497320]
    },
    {
      name: "Copenhagen 2026",
      baseUrl: "https://cph-invitational.dk/rest/results_api/call",
      tournamentId: 69939565,
      teamIds: [74378470]
    },
    {
      name: "Blackeberg 2026",
      baseUrl: "https://blackebergbasketcup.cupmanager.net/rest/results_api/call",
      tournamentId: 72864297,
      teamIds: [82471420, 83155247]
    },
    {
      name: "Södertälje 2026",
      baseUrl: "https://sodertaljeopen.cupmanager.net/rest/results_api/call",
      tournamentId: 74326859,
      teamIds: [77287026, 86729611]
    },
    {
      name: "Lund 2027",
      baseUrl: "https://lundaspelenbasketball.cupmanager.net/rest/results_api/call",
      tournamentId: 77141077,
      teamIds: [88313142, 88546425]
    }
  ]
};
