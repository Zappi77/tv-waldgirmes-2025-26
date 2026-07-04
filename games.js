const teamBadges = {
  "DSHS SnowTrex Köln": {
    "short": "DSK",
    "color": "#0D6FB8",
    "text": "#FFFFFF"
  },
  "Eintracht Spontent Düsseldorf": {
    "short": "ESD",
    "color": "#343434",
    "text": "#FFFFFF"
  },
  "ESA Grimma Volleys": {
    "short": "EGV",
    "color": "#C3C3C3",
    "text": "#111111"
  },
  "BayerVolleys Leverkusen": {
    "short": "BVL",
    "color": "#343434",
    "text": "#FFFFFF"
  },
  "NawaRo Straubing": {
    "short": "STR",
    "color": "#EE7101",
    "text": "#FFFFFF"
  },
  "Neuseenland-Volleys Markkleeberg": {
    "short": "NVM",
    "color": "#65B32E",
    "text": "#FFFFFF"
  },
  "Sparkassen Wildcats Stralsund": {
    "short": "SWS",
    "color": "#343434",
    "text": "#FFFFFF"
  },
  "TV Planegg-Krailling": {
    "short": "TVP",
    "color": "#A4CFA1",
    "text": "#111111"
  },
  "TV Waldgirmes": {
    "short": "TVW",
    "color": "#3898CF",
    "text": "#FFFFFF"
  },
  "VCO Dresden": {
    "short": "VCO",
    "color": "#009CD0",
    "text": "#FFFFFF"
  },
  "VfL Oythe": {
    "short": "OYT",
    "color": "#E31825",
    "text": "#FFFFFF"
  },
  "Rote Raben Vilsbiburg": {
    "short": "RRV",
    "color": "#E20010",
    "text": "#FFFFFF"
  },
  "BBSC Berlin": {
    "short": "BER",
    "color": "#D70079",
    "text": "#FFFFFF"
  },
  "TV Dingolfing": {
    "short": "TVD",
    "color": "#E0B187",
    "text": "#111111"
  },
  "TV Hörde": {
    "short": "TVH",
    "color": "#111111",
    "text": "#FFFFFF"
  }
};

const teamProfileUrls = {
  "DSHS SnowTrex Köln": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776308895",
  "Eintracht Spontent Düsseldorf": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776311815",
  "ESA Grimma Volleys": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776308803",
  "BayerVolleys Leverkusen": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776308933",
  "NawaRo Straubing": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776308823",
  "Neuseenland-Volleys Markkleeberg": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309559",
  "Sparkassen Wildcats Stralsund": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309386",
  "TV Planegg-Krailling": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309673",
  "TV Waldgirmes": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309795",
  "VCO Dresden": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309105",
  "VfL Oythe": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776308853",
  "Rote Raben Vilsbiburg": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309082",
  "BBSC Berlin": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776308987",
  "TV Dingolfing": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309004",
  "TV Hörde": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?c.teamId=776309275"
};

const teamLogoUrls = {
  "DSHS SnowTrex Köln": "https://www.volleyball-bundesliga.de/uploads/9d7057ef-e7c8-4d41-9c70-3efce1b653a3/DSHS+SnowTrex+K%C3%B6ln.png",
  "BBSC Berlin": "https://www.volleyball-bundesliga.de/uploads/131fc503-06e0-4f69-a475-84adf278b0d9/BBSC+Berlin.png",
  "BayerVolleys Leverkusen": "https://www.volleyball-bundesliga.de/uploads/bb11fe67-9f40-49ed-a42f-1e99316dadf9/Bayer+Leverkusen.png",
  "ESA Grimma Volleys": "https://www.volleyball-bundesliga.de/uploads/e1c6edbd-64a5-4055-8f01-28c03e70f558/ESA+Grimma+Volleys_kreis.png",
  "Eintracht Spontent Düsseldorf": "https://www.volleyball-bundesliga.de/uploads/11eb6af6-6268-4767-8c60-813b6161d2fc/Eintracht+Spontent_Kreis.png",
  "TV Hörde": "https://www.volleyball-bundesliga.de/uploads/0a049112-a6b6-49b9-8e9d-38f09c907cb7/TV+H%C3%B6rde.png",
  "VfL Oythe": "https://www.volleyball-bundesliga.de/uploads/10c17d7b-d082-4d7d-a4e0-f1d800544ff8/oythe.png",
  "NawaRo Straubing": "https://www.volleyball-bundesliga.de/uploads/825c2558-e734-45c0-a93d-261df75fb4c3/Straubing.png",
  "Neuseenland-Volleys Markkleeberg": "https://www.volleyball-bundesliga.de/uploads/befce1b4-d568-4ffd-928a-d351be3301eb/Neuseenland-Volleys+Markkleeberg.png",
  "Rote Raben Vilsbiburg": "https://www.volleyball-bundesliga.de/uploads/19de3821-7526-4e46-a0b9-9cd60bf0535e/Vilsbiburg.png",
  "Sparkassen Wildcats Stralsund": "https://www.volleyball-bundesliga.de/uploads/edc53223-6279-497b-8f0c-a3b2bf93eed8/Sparkassen+Wildcats+Stralsund.png",
  "TV Dingolfing": "https://www.volleyball-bundesliga.de/uploads/b87f5e38-7eb4-4966-84a1-be0e4839f151/TV+Dingolfing.png",
  "TV Planegg-Krailling": "https://www.volleyball-bundesliga.de/uploads/c44d2e47-3206-4312-ac8e-067faff3ac85/Planegg-Krailling_Kreis.png",
  "TV Waldgirmes": "https://www.volleyball-bundesliga.de/uploads/89cb6afe-a0c8-4c30-a4c6-34cbe79176aa/TV_Waldgirmes_kreis.png",
  "VCO Dresden": "https://www.volleyball-bundesliga.de/uploads/33ebca47-ee88-4505-80a3-8f625a651bdc/Dresden.png"
};

const youtubeViewsDate = "27.06.2026";

const youtubeViews = {
  "3001": 1782,
  "3013": 1896,
  "3015": 1577,
  "3026": 1454,
  "3029": 1385,
  "3039": 1680,
  "3043": 2911,
  "3052": 1118,
  "3057": 976,
  "3065": 825,
  "3071": 759,
  "3078": 914,
  "3091": 2110,
  "3092": 1206,
  "3104": 1515,
  "3106": 1087,
  "3117": 896,
  "3120": 888,
  "3130": 1413,
  "3134": 3296,
  "3143": 805,
  "3148": 834,
  "3156": 975,
  "3162": 1569,
  "3169": 809,
  "3182": 1235,
  "3183": 1207,
  "3197": 1637
};

const finalStandingsSource = "VBL-Tabelle, Stand 06.05.2026";

const finalStandings = {
  "overall": [
    {
      "rank": 1,
      "team": "Rote Raben Vilsbiburg",
      "played": 28,
      "wins": 26,
      "sets": "80:11",
      "balls": "2215:1651",
      "points": 79
    },
    {
      "rank": 2,
      "team": "NawaRo Straubing",
      "played": 28,
      "wins": 24,
      "sets": "76:28",
      "balls": "2439:1973",
      "points": 72
    },
    {
      "rank": 3,
      "team": "VfL Oythe",
      "played": 28,
      "wins": 24,
      "sets": "75:32",
      "balls": "2485:2184",
      "points": 69
    },
    {
      "rank": 4,
      "team": "TV Planegg-Krailling",
      "played": 28,
      "wins": 22,
      "sets": "71:30",
      "balls": "2327:2023",
      "points": 63
    },
    {
      "rank": 5,
      "team": "VCO Dresden",
      "played": 28,
      "wins": 17,
      "sets": "65:45",
      "balls": "2422:2341",
      "points": 52
    },
    {
      "rank": 6,
      "team": "DSHS SnowTrex Köln",
      "played": 28,
      "wins": 15,
      "sets": "56:52",
      "balls": "2357:2400",
      "points": 45
    },
    {
      "rank": 7,
      "team": "BayerVolleys Leverkusen",
      "played": 28,
      "wins": 15,
      "sets": "55:53",
      "balls": "2358:2293",
      "points": 44
    },
    {
      "rank": 8,
      "team": "TV Waldgirmes",
      "played": 28,
      "wins": 14,
      "sets": "54:49",
      "balls": "2258:2248",
      "points": 42
    },
    {
      "rank": 9,
      "team": "ESA Grimma Volleys",
      "played": 28,
      "wins": 13,
      "sets": "49:59",
      "balls": "2282:2309",
      "points": 35
    },
    {
      "rank": 10,
      "team": "Sparkassen Wildcats Stralsund",
      "played": 28,
      "wins": 11,
      "sets": "49:63",
      "balls": "2332:2464",
      "points": 35
    },
    {
      "rank": 11,
      "team": "Eintracht Spontent Düsseldorf",
      "played": 28,
      "wins": 9,
      "sets": "43:67",
      "balls": "2284:2456",
      "points": 27
    },
    {
      "rank": 12,
      "team": "Neuseenland-Volleys Markkleeberg",
      "played": 28,
      "wins": 7,
      "sets": "34:70",
      "balls": "2128:2386",
      "points": 21
    },
    {
      "rank": 13,
      "team": "TV Dingolfing",
      "played": 28,
      "wins": 5,
      "sets": "32:75",
      "balls": "2134:2493",
      "points": 18
    },
    {
      "rank": 14,
      "team": "TV Hörde",
      "played": 28,
      "wins": 4,
      "sets": "26:77",
      "balls": "2067:2405",
      "points": 16
    },
    {
      "rank": 15,
      "team": "BBSC Berlin",
      "played": 28,
      "wins": 4,
      "sets": "24:78",
      "balls": "1968:2430",
      "points": 12
    }
  ],
  "home": [
    {
      "rank": 1,
      "team": "Rote Raben Vilsbiburg",
      "played": 14,
      "wins": 14,
      "sets": "42:3",
      "balls": "1108:803",
      "points": 42
    },
    {
      "rank": 2,
      "team": "VfL Oythe",
      "played": 14,
      "wins": 13,
      "sets": "41:10",
      "balls": "1229:1000",
      "points": 40
    },
    {
      "rank": 3,
      "team": "NawaRo Straubing",
      "played": 14,
      "wins": 11,
      "sets": "37:15",
      "balls": "1215:1018",
      "points": 35
    },
    {
      "rank": 4,
      "team": "TV Planegg-Krailling",
      "played": 14,
      "wins": 11,
      "sets": "34:15",
      "balls": "1121:975",
      "points": 31
    },
    {
      "rank": 5,
      "team": "VCO Dresden",
      "played": 14,
      "wins": 8,
      "sets": "32:24",
      "balls": "1243:1190",
      "points": 24
    },
    {
      "rank": 6,
      "team": "BayerVolleys Leverkusen",
      "played": 14,
      "wins": 8,
      "sets": "31:26",
      "balls": "1245:1165",
      "points": 24
    },
    {
      "rank": 7,
      "team": "TV Waldgirmes",
      "played": 14,
      "wins": 8,
      "sets": "28:24",
      "balls": "1143:1119",
      "points": 23
    },
    {
      "rank": 8,
      "team": "Sparkassen Wildcats Stralsund",
      "played": 14,
      "wins": 7,
      "sets": "29:28",
      "balls": "1205:1241",
      "points": 21
    },
    {
      "rank": 9,
      "team": "DSHS SnowTrex Köln",
      "played": 14,
      "wins": 7,
      "sets": "27:28",
      "balls": "1162:1199",
      "points": 20
    },
    {
      "rank": 10,
      "team": "ESA Grimma Volleys",
      "played": 14,
      "wins": 7,
      "sets": "27:28",
      "balls": "1201:1165",
      "points": 19
    },
    {
      "rank": 11,
      "team": "Eintracht Spontent Düsseldorf",
      "played": 14,
      "wins": 5,
      "sets": "25:30",
      "balls": "1196:1187",
      "points": 18
    },
    {
      "rank": 12,
      "team": "TV Dingolfing",
      "played": 14,
      "wins": 5,
      "sets": "20:33",
      "balls": "1078:1210",
      "points": 14
    },
    {
      "rank": 13,
      "team": "TV Hörde",
      "played": 14,
      "wins": 4,
      "sets": "17:35",
      "balls": "1093:1199",
      "points": 13
    },
    {
      "rank": 14,
      "team": "Neuseenland-Volleys Markkleeberg",
      "played": 14,
      "wins": 4,
      "sets": "16:34",
      "balls": "1023:1145",
      "points": 11
    },
    {
      "rank": 15,
      "team": "BBSC Berlin",
      "played": 14,
      "wins": 2,
      "sets": "12:38",
      "balls": "983:1195",
      "points": 7
    }
  ],
  "away": [
    {
      "rank": 1,
      "team": "NawaRo Straubing",
      "played": 14,
      "wins": 13,
      "sets": "39:13",
      "balls": "1224:955",
      "points": 37
    },
    {
      "rank": 2,
      "team": "Rote Raben Vilsbiburg",
      "played": 14,
      "wins": 12,
      "sets": "38:8",
      "balls": "1107:848",
      "points": 37
    },
    {
      "rank": 3,
      "team": "TV Planegg-Krailling",
      "played": 14,
      "wins": 11,
      "sets": "37:15",
      "balls": "1206:1048",
      "points": 32
    },
    {
      "rank": 4,
      "team": "VfL Oythe",
      "played": 14,
      "wins": 11,
      "sets": "34:22",
      "balls": "1256:1184",
      "points": 29
    },
    {
      "rank": 5,
      "team": "VCO Dresden",
      "played": 14,
      "wins": 9,
      "sets": "33:21",
      "balls": "1179:1151",
      "points": 28
    },
    {
      "rank": 6,
      "team": "DSHS SnowTrex Köln",
      "played": 14,
      "wins": 8,
      "sets": "29:24",
      "balls": "1195:1201",
      "points": 25
    },
    {
      "rank": 7,
      "team": "BayerVolleys Leverkusen",
      "played": 14,
      "wins": 7,
      "sets": "24:27",
      "balls": "1113:1128",
      "points": 20
    },
    {
      "rank": 8,
      "team": "TV Waldgirmes",
      "played": 14,
      "wins": 6,
      "sets": "26:25",
      "balls": "1115:1129",
      "points": 19
    },
    {
      "rank": 9,
      "team": "ESA Grimma Volleys",
      "played": 14,
      "wins": 6,
      "sets": "22:31",
      "balls": "1081:1144",
      "points": 16
    },
    {
      "rank": 10,
      "team": "Sparkassen Wildcats Stralsund",
      "played": 14,
      "wins": 4,
      "sets": "20:35",
      "balls": "1127:1223",
      "points": 14
    },
    {
      "rank": 11,
      "team": "Neuseenland-Volleys Markkleeberg",
      "played": 14,
      "wins": 3,
      "sets": "18:36",
      "balls": "1105:1241",
      "points": 10
    },
    {
      "rank": 12,
      "team": "Eintracht Spontent Düsseldorf",
      "played": 14,
      "wins": 4,
      "sets": "18:37",
      "balls": "1088:1269",
      "points": 9
    },
    {
      "rank": 13,
      "team": "BBSC Berlin",
      "played": 14,
      "wins": 2,
      "sets": "12:40",
      "balls": "985:1235",
      "points": 5
    },
    {
      "rank": 14,
      "team": "TV Dingolfing",
      "played": 14,
      "wins": 0,
      "sets": "12:42",
      "balls": "1056:1283",
      "points": 4
    },
    {
      "rank": 15,
      "team": "TV Hörde",
      "played": 14,
      "wins": 0,
      "sets": "9:42",
      "balls": "974:1206",
      "points": 3
    }
  ]
};

const playerProfileUrls = {
  "Alina Gottlebe-Fröhlich": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308987&userId=6226",
  "Amber de Tant": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308823&userId=751749162",
  "Annelis Lotte Denise Tyws": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308853&userId=767172913",
  "Annika Stenchly": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308895&userId=70003721",
  "Benja Lensing": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=69786660",
  "Elisabeth Kesper": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=767966578",
  "Elisabeth Kettenbach": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=59149633",
  "Emma Carlotta Dogu": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=685275014",
  "Franziska Nitsche": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309559&userId=9958921",
  "Frauke Böcker": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309275&userId=8173",
  "Gesa Brandstrup": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309386&userId=752329134",
  "Greta Martin": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=770212227",
  "Hanna Christin Lengkey": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308987&userId=772060842",
  "Jacklyn Simms": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308853&userId=777997441",
  "Jette Hippel": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309105&userId=777554134",
  "Joana Huber": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=762602031",
  "Lara Drölle": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776311815&userId=22326117",
  "Larissa Hiemer": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309386&userId=760515699",
  "Lena Olliges": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309105&userId=767131010",
  "Leonie Amann": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=70434234",
  "Lisa Winkler": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=760887593",
  "Maja Löcker": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=750736056",
  "Maret Schlinkheider": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=775700577",
  "Maya Lucia Kleinpeter": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776311815&userId=778128140",
  "Melanie Gosmann": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308895&userId=9969466",
  "Pia Fernau": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309082&userId=678774889",
  "Selina Ebner": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=767191582",
  "Sophie Dreblow": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308803&userId=383895",
  "Svenja Enning": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=29160657",
  "Tabea-Éliane Dreiack": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309559&userId=769049818",
  "Theresa Barner": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308823&userId=750792046",
  "Tina De Groot": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309082&userId=742835545",
  "Vanessa Gorny": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309275&userId=777566810",
  "Vanessa Krauß": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=742992709",
  "Ylva Holthues": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308803&userId=767267283",
  "Yva Cesar": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=69788235"
};

const gameSummaries = {};

const games = [
  {
    "number": 3001,
    "matchId": 777353336,
    "weekday": "Samstag",
    "date": "20.09.2025",
    "time": "20:00",
    "home": "TV Waldgirmes",
    "away": "TV Dingolfing",
    "score": "3:0",
    "ballPoints": "75:53",
    "sets": [
      "25:17",
      "25:15",
      "25:21"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/cfe6317d-8e0c-466d-a996-7ee35458232b/3001",
    "venue": "Sporthalle der Lahntalschule Atzbach",
    "spectators": 150,
    "duration": 66,
    "mvps": [
      {
        "team": "TV Waldgirmes",
        "name": "Benja Lensing",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=69786660"
      },
      {
        "team": "TV Dingolfing",
        "name": "Lisa Winkler",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=760887593"
      }
    ],
    "rankAfter": 3,
    "summary": [
      "Waldgirmes legte beim Pro-Liga-Debüt einen Start nach Maß hin: Mit druckvollen Aufschlägen und sicherer Annahme geriet Dingolfing früh ins Hintertreffen. Der TVW kontrollierte alle drei Sätze und gewann deutlich mit 25:17, 25:15 und 25:21. Als MVPs wurden Benja Lensing (TV Waldgirmes) und Lisa Winkler (TV Dingolfing) ausgezeichnet."
    ],
    "videoUrl": "https://www.youtube.com/live/VPvNgRcJTd8?si=3_vWINzSZNnkLUdm",
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778417101",
    "articleLinks": [
      {
        "title": "Missglückter Saisonstart",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778417101"
      },
      {
        "title": "TVW startet mit 3:0 Sieg in die neue Liga",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778416831"
      },
      {
        "title": "TVW Frauen legen daheim los",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778393480"
      },
      {
        "title": "Saisonstart in Waldgirmes",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778360474"
      }
    ],
    "youtubeViews": 1782
  },
  {
    "number": 3013,
    "matchId": 777353373,
    "weekday": "Samstag",
    "date": "27.09.2025",
    "time": "19:00",
    "home": "Rote Raben Vilsbiburg",
    "away": "TV Waldgirmes",
    "score": "3:1",
    "ballPoints": "98:86",
    "sets": [
      "23:25",
      "25:21",
      "25:18",
      "25:22"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/79a714ce-3713-423d-ae1a-e2ce60824a0d/3013",
    "venue": "Ballsporthalle Vilsbiburg",
    "spectators": 583,
    "duration": 100,
    "mvps": [
      {
        "team": "Rote Raben Vilsbiburg",
        "name": "Pia Fernau",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309082&userId=678774889"
      },
      {
        "team": "TV Waldgirmes",
        "name": "Emma Carlotta Dogu",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=685275014"
      }
    ],
    "rankAfter": 6,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778486623",
    "summary": [
      "Waldgirmes überraschte den Favoriten zunächst und holte den ersten Satz mit 25:23. Vilsbiburg erhöhte danach den Druck, entschied drei umkämpfte Durchgänge nacheinander für sich und drehte die Partie zum 3:1-Heimsieg. Als MVPs wurden Pia Fernau (Rote Raben Vilsbiburg) und Emma Carlotta Dogu (TV Waldgirmes) ausgezeichnet."
    ],
    "videoUrl": "https://www.youtube.com/live/L8OjY6OCCwM?si=mZwtjTdO1zpVtxfs",
    "youtubeViews": 1896,
    "articleLinks": [
      {
        "title": "3:1-Sieg im ersten Heimspiel",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778486623"
      },
      {
        "title": "Spannung vor dem ersten Heimspiel",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778455404"
      }
    ]
  },
  {
    "number": 3197,
    "matchId": 777354574,
    "weekday": "Samstag",
    "date": "04.10.2025",
    "time": "16:00",
    "home": "TV Waldgirmes",
    "away": "VCO Dresden",
    "score": "1:3",
    "ballPoints": "83:97",
    "sets": [
      "25:22",
      "18:25",
      "22:25",
      "18:25"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/b38d05d0-1744-4477-8398-c6957afa4a55/3197",
    "venue": "Sporthalle der Lahntalschule Atzbach",
    "spectators": 50,
    "duration": 91,
    "mvps": [
      {
        "team": "TV Waldgirmes",
        "name": "Emma Carlotta Dogu",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=685275014"
      },
      {
        "team": "VCO Dresden",
        "name": "Lena Olliges",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309105&userId=767131010"
      }
    ],
    "rankAfter": 9,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778745287",
    "summary": [
      "Nach frühem Dresdner Vorsprung stabilisierte Waldgirmes Annahme und Abwehr und gewann den ersten Satz mit 25:22. Anschließend übernahm der VCO wieder die Kontrolle und entschied die folgenden Durchgänge mit 25:18, 25:22 und 25:18 zum 3:1-Auswärtssieg. Als MVPs wurden Emma Carlotta Dogu (TV Waldgirmes) und Lena Olliges (VCO Dresden) ausgezeichnet."
    ],
    "videoUrl": "https://www.youtube.com/live/acwPxPbJXro?si=iYZ0WwHHOvlWhHb5",
    "youtubeViews": 1637,
    "articleLinks": [
      {
        "title": "Unsere Damen sind in der Erfolgsspur.",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778745287"
      },
      {
        "title": "Abschluss eines intensiven Wochenende",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778546892"
      },
      {
        "title": "Doppelspieltag in Waldgirmes",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778546795"
      },
      {
        "title": "Lokaler Nachbericht",
        "url": "https://www.giessener-allgemeine.de/sport/lokalsport/sieg-und-niederlage-93974740.html"
      }
    ]
  },
  {
    "number": 3015,
    "matchId": 777353422,
    "weekday": "Sonntag",
    "date": "05.10.2025",
    "time": "16:00",
    "home": "TV Waldgirmes",
    "away": "TV Hörde",
    "score": "3:1",
    "ballPoints": "94:78",
    "sets": [
      "19:25",
      "25:19",
      "25:14",
      "25:20"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/9db71173-2677-40f8-b48a-7a4b436c6b6b/3015",
    "venue": "Sporthalle der Lahntalschule Atzbach",
    "spectators": 80,
    "duration": 100,
    "mvps": [
      {
        "team": "TV Waldgirmes",
        "name": "Elisabeth Kesper",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=767966578"
      },
      {
        "team": "TV Hörde",
        "name": "Frauke Böcker",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309275&userId=8173"
      }
    ],
    "rankAfter": 6,
    "summary": [
      "Hörde erwischte den besseren Start und gewann den Auftaktsatz mit 25:19. Waldgirmes reagierte überzeugend, steigerte Aufschlagdruck und Angriff und gab in den drei folgenden Sätzen nur noch 53 Punkte ab – das 3:1 machte das erfolgreiche Doppelspiel-Wochenende komplett. Als MVPs wurden Elisabeth Kesper (TV Waldgirmes) und Frauke Böcker (TV Hörde) ausgezeichnet."
    ],
    "videoUrl": "https://www.youtube.com/live/PKLazB6ta1I?si=NMfYSXLj23zeQF7y",
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778587417",
    "articleLinks": [
      {
        "title": "Doppelspieltag mit Sieg und Niederlage und",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778587417"
      },
      {
        "title": "Leider keine Punkte in Waldgirmes",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778584847"
      },
      {
        "title": "Weiterer Spielbericht",
        "url": "https://www.volleyball-bundesliga.de/cms/home/2_bundesliga_frauen/2_bundesliga_frauen_pro/mannschaften.xhtml?766577326.showSingleArticle=778546892&c.teamId=776309795&c.view=news"
      }
    ],
    "youtubeViews": 1577
  },
  {
    "number": 3026,
    "matchId": 777353453,
    "weekday": "Samstag",
    "date": "11.10.2025",
    "time": "15:30",
    "home": "BBSC Berlin",
    "away": "TV Waldgirmes",
    "score": "0:3",
    "ballPoints": "52:75",
    "sets": [
      "22:25",
      "14:25",
      "16:25"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/758f6a85-fdfa-46f2-9de1-cbd6b1f561de/3026",
    "venue": "Sporthalle Hämmerlingstraße",
    "spectators": 135,
    "duration": 66,
    "mvps": [
      {
        "team": "BBSC Berlin",
        "name": "Hanna Christin Lengkey",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308987&userId=772060842"
      },
      {
        "team": "TV Waldgirmes",
        "name": "Leonie Amann",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=70434234"
      }
    ],
    "rankAfter": 4,
    "summary": [
      "In Berlin behauptete sich Waldgirmes im ausgeglichenen ersten Satz mit 25:22. Danach dominierte der Aufsteiger die Partie deutlich, ließ dem ersatzgeschwächten BBSC mit 25:14 und 25:16 kaum noch Möglichkeiten und feierte den ersten Auswärtssieg. Als MVPs wurden Hanna Christin Lengkey (BBSC Berlin) und Leonie Amann (TV Waldgirmes) ausgezeichnet."
    ],
    "videoUrl": "https://www.youtube.com/live/pzAx-tHBD2A?si=yw_bIBGRisMrqGbd",
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778688317",
    "articleLinks": [
      {
        "title": "Erster Auswärtssieg für Waldgirmes.",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778688317"
      },
      {
        "title": "BBSC muss Situation akzeptieren",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778677530"
      },
      {
        "title": "Nach dem Sieg ist vor Berlin",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778636495"
      },
      {
        "title": "Waldgirmes: Aufsteiger mit Bekannten",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778620484"
      }
    ],
    "youtubeViews": 1454
  },
  {
    "number": 3029,
    "matchId": 777353508,
    "weekday": "Samstag",
    "date": "18.10.2025",
    "time": "20:00",
    "home": "TV Waldgirmes",
    "away": "ESA Grimma Volleys",
    "score": "3:0",
    "ballPoints": "75:51",
    "sets": [
      "25:19",
      "25:11",
      "25:21"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/813b3e17-f426-4927-8647-18d1fd2e921e/3029",
    "venue": "Sporthalle der Lahntalschule Atzbach",
    "spectators": 80,
    "duration": 70,
    "mvps": [
      {
        "team": "TV Waldgirmes",
        "name": "Vanessa Krauß",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=742992709"
      },
      {
        "team": "ESA Grimma Volleys",
        "name": "Ylva Holthues",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308803&userId=767267283"
      }
    ],
    "rankAfter": 4,
    "summary": [
      "Waldgirmes bestätigte seine starke Frühform mit einem souveränen Heimsieg gegen Grimma. Nach dem 25:19 zum Auftakt dominierte der TVW den zweiten Satz mit 25:11 und brachte auch den dritten Durchgang mit 25:21 sicher nach Hause. Als MVPs wurden Vanessa Krauß (TV Waldgirmes) und Ylva Holthues (ESA Grimma Volleys) ausgezeichnet."
    ],
    "videoUrl": "https://www.youtube.com/live/aaz57m8uz5s?si=4g1GuSv6u03HISz_",
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778796186",
    "articleLinks": [
      {
        "title": "Waldgirmes in der Erfolgsspur",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778796186"
      }
    ],
    "youtubeViews": 1385
  },
  {
    "number": 3039,
    "matchId": 777353533,
    "weekday": "Samstag",
    "date": "01.11.2025",
    "time": "17:00",
    "home": "Sparkassen Wildcats Stralsund",
    "away": "TV Waldgirmes",
    "score": "0:3",
    "ballPoints": "51:75",
    "sets": [
      "14:25",
      "22:25",
      "15:25"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/e8f9aa06-d341-4d61-b161-c627cfed4adf/3039",
    "venue": "Diesterweg-Sporthalle",
    "spectators": 385,
    "duration": 76,
    "mvps": [
      {
        "team": "Sparkassen Wildcats Stralsund",
        "name": "Larissa Hiemer",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309386&userId=760515699"
      },
      {
        "team": "TV Waldgirmes",
        "name": "Leonie Amann",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=70434234"
      }
    ],
    "rankAfter": 3,
    "summary": [
      "Waldgirmes setzte Stralsund von Beginn an unter Druck und gewann den ersten Satz deutlich mit 25:14. Nur im zweiten Durchgang wurde es beim 25:22 enger; anschließend machten die Gäste mit 25:15 den klaren 3:0-Auswärtssieg perfekt. Als MVPs wurden Larissa Hiemer (Sparkassen Wildcats Stralsund) und Leonie Amann (TV Waldgirmes) ausgezeichnet."
    ],
    "videoUrl": "https://www.youtube.com/live/cd6jF9sQbIk?si=LlGzQbZ7hJeaZkAn",
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779017940",
    "articleLinks": [
      {
        "title": "Waldgirmes ist nicht zu bremsen",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779017940"
      },
      {
        "title": "Das war eine schwache Leistung",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778999416"
      },
      {
        "title": "Der nächste Heimsieg soll her",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=778967555"
      }
    ],
    "youtubeViews": 1680
  },
  {
    "number": 3043,
    "matchId": 777353594,
    "weekday": "Samstag",
    "date": "15.11.2025",
    "time": "20:00",
    "home": "TV Waldgirmes",
    "away": "Eintracht Spontent Düsseldorf",
    "score": "3:1",
    "ballPoints": "90:73",
    "sets": [
      "15:25",
      "25:17",
      "25:19",
      "25:12"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/3facf766-7220-4769-b191-f53f57d1fc69/3043",
    "venue": "Sporthalle der Lahntalschule Atzbach",
    "spectators": 150,
    "duration": 84,
    "mvps": [
      {
        "team": "TV Waldgirmes",
        "name": "Leonie Amann",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=70434234"
      },
      {
        "team": "Eintracht Spontent Düsseldorf",
        "name": "Lara Drölle",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776311815&userId=22326117"
      }
    ],
    "rankAfter": 2,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779286379",
    "summary": [
      "Düsseldorf bestimmte zunächst das Geschehen und gewann den ersten Satz mit 25:15. Waldgirmes fand danach seinen Rhythmus, drehte die Partie mit immer größerer Kontrolle und entschied die folgenden Sätze 25:17, 25:19 und 25:12. Als MVPs wurden Leonie Amann (TV Waldgirmes) und Lara Drölle (Eintracht Spontent Düsseldorf) ausgezeichnet."
    ],
    "videoUrl": "https://www.youtube.com/watch?v=GkEZGGsLrRo&pp=ygUwRFlOIEVpbnRyYWNodCBTcG9udGVudCBEw7xzc2VsZG9yZiBUViBXYWxkZ2lybWVz",
    "youtubeViews": 2911,
    "articleLinks": [
      {
        "title": "Waldgirmes dreht das Spiel",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779286379"
      },
      {
        "title": "Nach dem Pokalspiel ist vor dem Liga Spiel",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779254320"
      }
    ]
  },
  {
    "number": 3052,
    "matchId": 777353613,
    "weekday": "Samstag",
    "date": "22.11.2025",
    "time": "19:00",
    "home": "NawaRo Straubing",
    "away": "TV Waldgirmes",
    "score": "3:1",
    "ballPoints": "94:92",
    "sets": [
      "17:25",
      "27:25",
      "25:20",
      "25:22"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/4e3282e7-ccd9-4d53-9bad-7cda3bd1f088/3052",
    "venue": "turmair Volleyballarena",
    "spectators": 250,
    "duration": 94,
    "mvps": [
      {
        "team": "NawaRo Straubing",
        "name": "Theresa Barner",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308823&userId=750792046"
      },
      {
        "team": "TV Waldgirmes",
        "name": "Maja Löcker",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=750736056"
      }
    ],
    "rankAfter": 4,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779392290",
    "summary": [
      "Waldgirmes startete in Straubing stark und gewann den ersten Satz mit 25:17. Im zweiten Durchgang fehlten beim 25:27 nur zwei Punkte zur 2:0-Führung; anschließend setzte sich NawaRo mit 25:20 und 25:22 zum 3:1 durch. Als MVPs wurden Theresa Barner (NawaRo Straubing) und Maja Löcker (TV Waldgirmes) ausgezeichnet."
    ],
    "videoUrl": "https://www.youtube.com/live/2RGQWsr9K94?si=CrUJR-UriWw-uvze",
    "youtubeViews": 1118,
    "articleLinks": [
      {
        "title": "Waldgirmes verpasst Punktgewinn",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779392290"
      },
      {
        "title": "Beeindruckender Heimsieg!",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779360912"
      },
      {
        "title": "Straubing empfängt den Tabellenzweiten.",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779342311"
      }
    ]
  },
  {
    "number": 3057,
    "matchId": 777353680,
    "weekday": "Samstag",
    "date": "29.11.2025",
    "time": "20:00",
    "home": "TV Waldgirmes",
    "away": "BayerVolleys Leverkusen",
    "score": "3:1",
    "ballPoints": "94:89",
    "sets": [
      "17:25",
      "27:25",
      "25:18",
      "25:21"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/bdd6710a-e62e-47d8-b3bb-60a2ac6ad916/3057",
    "venue": "Sporthalle der Lahntalschule Atzbach",
    "spectators": 65,
    "duration": 99,
    "mvps": [
      {
        "team": "TV Waldgirmes",
        "name": "Leonie Amann",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=70434234"
      },
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Svenja Enning",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=29160657"
      }
    ],
    "rankAfter": 4,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779503595",
    "videoUrl": "https://www.youtube.com/watch?v=71rxtFJxuYk",
    "summary": [
      "Leverkusen gewann den Auftaktsatz mit 25:17, doch Waldgirmes antwortete in einem hochklassigen Heimspiel eindrucksvoll. Der TVW entschied drei enge Sätze mit 27:25, 25:18 und 25:21 und drehte die Partie zum 3:1. Als MVPs wurden Leonie Amann (TV Waldgirmes) und Svenja Enning (BayerVolleys Leverkusen) ausgezeichnet."
    ],
    "youtubeViews": 976,
    "articleLinks": [
      {
        "title": "Volleys unterliegen Waldgirmes",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779503595"
      },
      {
        "title": "Waldgirmes gewinnt hochklassiges Spiel.",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779501010"
      },
      {
        "title": "Unbekannter Gegner für die Volleys",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779462842"
      },
      {
        "title": "TVW Damen wollen zuhause wieder punkten",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779446660"
      }
    ]
  },
  {
    "number": 3065,
    "matchId": 777353693,
    "weekday": "Samstag",
    "date": "06.12.2025",
    "time": "19:00",
    "home": "TV Planegg-Krailling",
    "away": "TV Waldgirmes",
    "score": "3:1",
    "ballPoints": "98:77",
    "sets": [
      "25:18",
      "25:14",
      "23:25",
      "25:20"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/6866104b-c4dd-41a4-9169-dad36ad4aa83/3065",
    "venue": "Feodor-Lynen-Gymnasium",
    "spectators": 130,
    "duration": 90,
    "mvps": [
      {
        "team": "TV Planegg-Krailling",
        "name": "Joana Huber",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=762602031"
      },
      {
        "team": "TV Waldgirmes",
        "name": "Leonie Amann",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=70434234"
      }
    ],
    "rankAfter": 4,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779590017",
    "summary": [
      "Planegg-Krailling legte mit zwei klaren Satzgewinnen vor. Waldgirmes steigerte sich, erzwang mit einem 25:23 den vierten Durchgang und hielt die Partie dort lange offen, ehe der TVPK mit 25:20 den 3:1-Heimsieg sicherte. Als MVPs wurden Joana Huber (TV Planegg-Krailling) und Leonie Amann (TV Waldgirmes) ausgezeichnet."
    ],
    "videoUrl": "https://www.youtube.com/live/pwomfN_sZbE?si=58MUexnGUWxOjQ3Z",
    "youtubeViews": 825,
    "articleLinks": [
      {
        "title": "Wichtiger Sieg gegen Waldgirmes",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779590017"
      },
      {
        "title": "TVP empfängt Ligakonkurrent TV Waldgirmes",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779514910"
      }
    ]
  },
  {
    "number": 3071,
    "matchId": 777353766,
    "weekday": "Sonntag",
    "date": "14.12.2025",
    "time": "16:00",
    "home": "TV Waldgirmes",
    "away": "VfL Oythe",
    "score": "1:3",
    "ballPoints": "85:90",
    "sets": [
      "25:14",
      "24:26",
      "19:25",
      "17:25"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/a0ca158d-0db5-4bcb-b96f-972c18805c5e/3071",
    "venue": "Sporthalle der Lahntalschule Atzbach",
    "spectators": 60,
    "duration": 100,
    "mvps": [
      {
        "team": "TV Waldgirmes",
        "name": "Greta Martin",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=770212227"
      },
      {
        "team": "VfL Oythe",
        "name": "Annelis Lotte Denise Tyws",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308853&userId=767172913"
      }
    ],
    "rankAfter": 7,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779715486",
    "summary": [
      "Mit einem furiosen 25:14 erwischte Waldgirmes einen Traumstart gegen Oythe. Der zweite Satz kippte erst in der Verlängerung mit 26:24 zum VfL; danach übernahmen die Gäste zunehmend die Kontrolle und gewannen 25:19 sowie 25:17. Als MVPs wurden Greta Martin (TV Waldgirmes) und Annelis Lotte Denise Tyws (VfL Oythe) ausgezeichnet."
    ],
    "videoUrl": "https://www.youtube.com/live/_hDuB_-8Svg?si=_QCMSoaTW3JaTYD9",
    "youtubeViews": 759,
    "articleLinks": [
      {
        "title": "Waldgirmes verliert nach Führung",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779715486"
      }
    ]
  },
  {
    "number": 3078,
    "matchId": 777353809,
    "weekday": "Samstag",
    "date": "20.12.2025",
    "time": "20:00",
    "home": "TV Waldgirmes",
    "away": "DSHS SnowTrex Köln",
    "score": "1:3",
    "ballPoints": "83:96",
    "sets": [
      "21:25",
      "22:25",
      "25:21",
      "15:25"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/ee8dca3a-c0fd-4814-824b-b3df8999c4af/3078",
    "venue": "Sporthalle der Lahntalschule Atzbach",
    "spectators": 199,
    "duration": 94,
    "mvps": [
      {
        "team": "TV Waldgirmes",
        "name": "Emma Carlotta Dogu",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=685275014"
      },
      {
        "team": "DSHS SnowTrex Köln",
        "name": "Melanie Gosmann",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308895&userId=9969466"
      }
    ],
    "rankAfter": 7,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779814947",
    "videoUrl": "https://www.youtube.com/watch?v=khdnUTTvulc",
    "summary": [
      "Köln entschied die ersten beiden engen Sätze mit 25:21 und 25:22. Waldgirmes verkürzte durch ein 25:21 und durfte auf einen Punkt hoffen, doch SnowTrex dominierte den vierten Durchgang mit 25:15 und gewann 3:1. Als MVPs wurden Emma Carlotta Dogu (TV Waldgirmes) und Melanie Gosmann (DSHS SnowTrex Köln) ausgezeichnet."
    ],
    "youtubeViews": 914,
    "articleLinks": [
      {
        "title": "TVW beendet das Jahr als Tabellenachter",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779814947"
      },
      {
        "title": "Köln vor schwieriger Aufgabe",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779757134"
      },
      {
        "title": "Weiterer Spielbericht",
        "url": "https://www.dshs-snowtrex-koeln.de/sechspunkte-wochenende-fuer-koeln-dshs-snowtrex-koeln-verabschiedet-sich-positiv-in-die-feiertagspause/"
      }
    ]
  },
  {
    "number": 3091,
    "matchId": 777353852,
    "weekday": "Sonntag",
    "date": "04.01.2026",
    "time": "15:00",
    "home": "Neuseenland-Volleys Markkleeberg",
    "away": "TV Waldgirmes",
    "score": "3:2",
    "ballPoints": "106:96",
    "sets": [
      "23:25",
      "25:18",
      "18:25",
      "25:16",
      "15:12"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/f82221d1-9016-4952-a289-3ffccb195b97/3091",
    "venue": "Neuseenlandhalle",
    "spectators": 302,
    "duration": 114,
    "mvps": [
      {
        "team": "Neuseenland-Volleys Markkleeberg",
        "name": "Tabea-Éliane Dreiack",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309559&userId=769049818"
      },
      {
        "team": "TV Waldgirmes",
        "name": "Elisabeth Kesper",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=767966578"
      }
    ],
    "rankAfter": 6,
    "summary": [
      "Waldgirmes ging in Markkleeberg zweimal nach Sätzen in Führung, doch die Gastgeberinnen fanden jeweils eine Antwort. Nach vier wechselhaften Durchgängen setzte sich Markkleeberg im Tie-Break mit 15:12 durch; der TVW nahm immerhin einen Tabellenpunkt mit. Als MVPs wurden Tabea-Éliane Dreiack (Neuseenland-Volleys Markkleeberg) und Elisabeth Kesper (TV Waldgirmes) ausgezeichnet."
    ],
    "videoUrl": "https://www.youtube.com/live/180yNPy02f4?si=wy6jp_EE9rSSFu_M",
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779942190",
    "articleLinks": [
      {
        "title": "Gelungener Markkleeberger Jahresstart",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779942190"
      },
      {
        "title": "Jahresauftakt gegen Mitaufsteiger",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779914664"
      }
    ],
    "youtubeViews": 2110
  },
  {
    "number": 3092,
    "matchId": 777353859,
    "weekday": "Sonntag",
    "date": "11.01.2026",
    "time": "15:00",
    "home": "TV Dingolfing",
    "away": "TV Waldgirmes",
    "score": "1:3",
    "ballPoints": "68:96",
    "sets": [
      "18:25",
      "25:21",
      "11:25",
      "14:25"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/b886c7b1-74d5-4cf5-b0ab-8e3f6ed3c9bf/3092",
    "venue": "Sporthalle Höll-Ost",
    "spectators": 103,
    "duration": 91,
    "mvps": [
      {
        "team": "TV Dingolfing",
        "name": "Selina Ebner",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309004&userId=767191582"
      },
      {
        "team": "TV Waldgirmes",
        "name": "Leonie Amann",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=70434234"
      }
    ],
    "rankAfter": 6,
    "summary": [
      "Waldgirmes startete in Dingolfing mit einem 25:18, musste aber den Satzausgleich hinnehmen. Danach spielte der TVW nahezu fehlerfrei, dominierte die Durchgänge drei und vier mit 25:11 sowie 25:14 und gewann verdient 3:1. Als MVPs wurden Selina Ebner (TV Dingolfing) und Leonie Amann (TV Waldgirmes) ausgezeichnet."
    ],
    "videoUrl": "https://www.youtube.com/live/t2mjxIV53y0?si=xfPREEEsTsTdl-Ad",
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780025208",
    "articleLinks": [
      {
        "title": "Heimniederlage zum Jahresauftakt",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780025208"
      },
      {
        "title": "Heimspiel zum Jahresauftakt",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=779968104"
      }
    ],
    "youtubeViews": 1206
  },
  {
    "number": 3104,
    "matchId": 777353938,
    "weekday": "Samstag",
    "date": "17.01.2026",
    "time": "20:00",
    "home": "TV Waldgirmes",
    "away": "Rote Raben Vilsbiburg",
    "score": "1:3",
    "ballPoints": "85:96",
    "sets": [
      "25:21",
      "22:25",
      "21:25",
      "17:25"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/56441e10-f3be-4bc8-b777-a2f58c798bde/3104",
    "venue": "Sporthalle der Lahntalschule Atzbach",
    "spectators": 150,
    "duration": 87,
    "mvps": [
      {
        "team": "TV Waldgirmes",
        "name": "Leonie Amann",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=70434234"
      },
      {
        "team": "Rote Raben Vilsbiburg",
        "name": "Tina De Groot",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309082&userId=742835545"
      }
    ],
    "rankAfter": 7,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780119820",
    "summary": [
      "Waldgirmes bot dem Tabellenführer im ersten Satz eine nahezu perfekte Leistung und gewann 25:21. Vilsbiburg stellte sich danach besser ein, setzte sich in drei zunehmend deutlichen Durchgängen durch und nahm mit dem 3:1 alle Punkte mit. Als MVPs wurden Leonie Amann (TV Waldgirmes) und Tina De Groot (Rote Raben Vilsbiburg) ausgezeichnet."
    ],
    "videoUrl": "https://www.youtube.com/live/gWTo4PeMiWI?si=m2jzjFJlhuw12KXw",
    "youtubeViews": 1515,
    "articleLinks": [
      {
        "title": "TVW liefert Tabellenführer heißen Kampf",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780119820"
      },
      {
        "title": "Mit Kampf und Leidenschaft zum Sieg",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780096933"
      },
      {
        "title": "Raben reisen mit Respekt nach Waldgirmes",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780088752"
      }
    ]
  },
  {
    "number": 3106,
    "matchId": 777353945,
    "weekday": "Sonntag",
    "date": "25.01.2026",
    "time": "16:00",
    "home": "TV Hörde",
    "away": "TV Waldgirmes",
    "score": "0:3",
    "ballPoints": "63:75",
    "sets": [
      "23:25",
      "20:25",
      "20:25"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/6f0e0bc5-5e30-46dc-a538-aa57cd194c25/3106",
    "venue": "Sporthalle Phoenix (Hörde III)",
    "spectators": 150,
    "duration": 80,
    "mvps": [
      {
        "team": "TV Hörde",
        "name": "Vanessa Gorny",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309275&userId=777566810"
      },
      {
        "team": "TV Waldgirmes",
        "name": "Leonie Amann",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=70434234"
      }
    ],
    "rankAfter": 7,
    "summary": [
      "Alle drei Sätze in Hörde waren lange offen, doch Waldgirmes blieb in den Schlussphasen konsequenter. Nach dem knappen 25:23 zum Auftakt folgten zwei 25:20-Satzgewinne und damit ein umkämpftes, aber glattes 3:0. Als MVPs wurden Vanessa Gorny (TV Hörde) und Leonie Amann (TV Waldgirmes) ausgezeichnet."
    ],
    "videoUrl": "https://www.youtube.com/live/NnJnccGN03w?si=OPLw20uEna4zapih",
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780235426",
    "articleLinks": [
      {
        "title": "Starke Leistung, kein Satzgewinn",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780235426"
      },
      {
        "title": "Erstes Heimspiel 2026",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780183155"
      }
    ],
    "youtubeViews": 1087
  },
  {
    "number": 3117,
    "matchId": 777354024,
    "weekday": "Samstag",
    "date": "31.01.2026",
    "time": "20:00",
    "home": "TV Waldgirmes",
    "away": "BBSC Berlin",
    "score": "3:0",
    "ballPoints": "76:59",
    "sets": [
      "26:24",
      "25:14",
      "25:21"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/bff81693-8707-41cf-bac7-a4642c4855a0/3117",
    "venue": "Sporthalle der Lahntalschule Atzbach",
    "spectators": 110,
    "duration": 70,
    "mvps": [
      {
        "team": "TV Waldgirmes",
        "name": "Maja Löcker",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=750736056"
      },
      {
        "team": "BBSC Berlin",
        "name": "Alina Gottlebe-Fröhlich",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308987&userId=6226"
      }
    ],
    "rankAfter": 7,
    "summary": [
      "Berlin hielt im ersten Satz stark dagegen, Waldgirmes setzte sich jedoch mit 26:24 durch. Der TVW nutzte den Schwung für ein klares 25:14 und ließ auch im dritten Durchgang beim 25:21 nichts mehr anbrennen. Als MVPs wurden Maja Löcker (TV Waldgirmes) und Alina Gottlebe-Fröhlich (BBSC Berlin) ausgezeichnet."
    ],
    "videoUrl": "https://www.youtube.com/live/HtdgcK05VWA?si=vAmHxYdleS97hfCN",
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780293908",
    "articleLinks": [
      {
        "title": "BBSC-Steigerung nicht belohnt",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780293908"
      }
    ],
    "youtubeViews": 896
  },
  {
    "number": 3120,
    "matchId": 777354031,
    "weekday": "Samstag",
    "date": "07.02.2026",
    "time": "18:00",
    "home": "ESA Grimma Volleys",
    "away": "TV Waldgirmes",
    "score": "3:0",
    "ballPoints": "79:60",
    "sets": [
      "29:27",
      "25:19",
      "25:14"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/4ed1c414-184d-412d-bc11-023907c3f536/3120",
    "venue": "Muldentalhalle",
    "spectators": 270,
    "duration": 74,
    "mvps": [
      {
        "team": "ESA Grimma Volleys",
        "name": "Sophie Dreblow",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308803&userId=383895"
      },
      {
        "team": "TV Waldgirmes",
        "name": "Leonie Amann",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=70434234"
      }
    ],
    "rankAfter": 7,
    "summary": [
      "Der erste Satz in Grimma war bis in die Verlängerung völlig offen, ging aber mit 29:27 an die Gastgeberinnen. Dieser Rückschlag zeigte Wirkung: Grimma spielte anschließend druckvoll und nahezu fehlerfrei und vollendete mit 25:19 und 25:14 die Revanche für das Hinspiel. Als MVPs wurden Sophie Dreblow (ESA Grimma Volleys) und Leonie Amann (TV Waldgirmes) ausgezeichnet."
    ],
    "videoUrl": "https://www.youtube.com/live/S1UCFiaGQvI?si=qAO7_vGTLljll5P9",
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780378303",
    "articleLinks": [
      {
        "title": "Klarer 3:0 Heimsieg der ESA VOLLEYS",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780378303"
      },
      {
        "title": "DUELL auf AUGENHÖHE",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780354994"
      }
    ],
    "youtubeViews": 888
  },
  {
    "number": 3183,
    "matchId": 777354418,
    "weekday": "Sonntag",
    "date": "08.02.2026",
    "time": "15:00",
    "home": "VCO Dresden",
    "away": "TV Waldgirmes",
    "score": "3:1",
    "ballPoints": "97:92",
    "sets": [
      "25:20",
      "21:25",
      "26:24",
      "25:23"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/54d96b56-eee2-45ef-8032-283ecbdcbd22/3183",
    "venue": "Schulsporthalle des Sportschulzentrum",
    "spectators": 83,
    "duration": 97,
    "mvps": [
      {
        "team": "VCO Dresden",
        "name": "Jette Hippel",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309105&userId=777554134"
      },
      {
        "team": "TV Waldgirmes",
        "name": "Yva Cesar",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=69788235"
      }
    ],
    "rankAfter": 7,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780403317",
    "summary": [
      "Dresden gewann den Auftaktsatz mit 25:20, Waldgirmes glich mit 25:21 aus. Im dritten Satz drehte der VCO einen deutlichen Rückstand noch zum 26:24 und brachte anschließend auch den engen vierten Durchgang mit 25:23 nach Hause. Als MVPs wurden Jette Hippel (VCO Dresden) und Yva Cesar (TV Waldgirmes) ausgezeichnet."
    ],
    "videoUrl": "https://www.youtube.com/live/Vm6rasmd99Y?si=uLMpf8_1DUzlumFb",
    "youtubeViews": 1207,
    "articleLinks": [
      {
        "title": "VCO Dresden gewinnt 3:1 gegen Waldgirmes",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780403317"
      },
      {
        "title": "Punkte sollen zuhause bleiben",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780363506"
      }
    ]
  },
  {
    "number": 3130,
    "matchId": 777354110,
    "weekday": "Samstag",
    "date": "14.02.2026",
    "time": "16:00",
    "home": "TV Waldgirmes",
    "away": "Sparkassen Wildcats Stralsund",
    "score": "3:2",
    "ballPoints": "110:105",
    "sets": [
      "23:25",
      "25:22",
      "22:25",
      "25:21",
      "15:12"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/e8df7f32-b086-48ef-a0d0-9aa11b2ca5ae/3130",
    "venue": "Sporthalle der Lahntalschule Atzbach",
    "spectators": 30,
    "duration": 118,
    "mvps": [
      {
        "team": "TV Waldgirmes",
        "name": "Benja Lensing",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=69786660"
      },
      {
        "team": "Sparkassen Wildcats Stralsund",
        "name": "Gesa Brandstrup",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309386&userId=752329134"
      }
    ],
    "rankAfter": 7,
    "summary": [
      "Stralsund ging in einem ausgeglichenen Spiel zweimal nach Sätzen in Führung. Waldgirmes erzwang jeweils den Ausgleich, drehte im vierten Durchgang einen Rückstand und behielt auch im Tie-Break die Nerven – 15:12 und 3:2 für den TVW. Als MVPs wurden Benja Lensing (TV Waldgirmes) und Gesa Brandstrup (Sparkassen Wildcats Stralsund) ausgezeichnet."
    ],
    "videoUrl": "https://www.youtube.com/live/TZYtxAiAM44?si=qD2IvALXSbcb2Fl3",
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780486359",
    "articleLinks": [
      {
        "title": "Revanche nicht gelungen",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780486359"
      },
      {
        "title": "Knapper Heimsieg",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780481359"
      },
      {
        "title": "Weiterer Trip in den Süden",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780439331"
      }
    ],
    "youtubeViews": 1413
  },
  {
    "number": 3134,
    "matchId": 777354117,
    "weekday": "Sonntag",
    "date": "22.02.2026",
    "time": "14:00",
    "home": "Eintracht Spontent Düsseldorf",
    "away": "TV Waldgirmes",
    "score": "0:3",
    "ballPoints": "66:75",
    "sets": [
      "23:25",
      "22:25",
      "21:25"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/7f081514-2bd6-4a1c-914b-8dda32bd7738/3134",
    "venue": "DH Brinckmannstraße, Hulda Pankok",
    "spectators": 100,
    "duration": 78,
    "mvps": [
      {
        "team": "Eintracht Spontent Düsseldorf",
        "name": "Maya Lucia Kleinpeter",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776311815&userId=778128140"
      },
      {
        "team": "TV Waldgirmes",
        "name": "Benja Lensing",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=69786660"
      }
    ],
    "rankAfter": 7,
    "videoUrl": "https://www.youtube.com/watch?v=UpgGZzo0GO4&pp=ygUwRFlOIEVpbnRyYWNodCBTcG9udGVudCBEw7xzc2VsZG9yZiBUViBXYWxkZ2lybWVz",
    "summary": [
      "In Düsseldorf blieb jeder Satz bis in die Schlussphase offen. Waldgirmes spielte jedoch ohne Wechsel bemerkenswert konstant, entschied die Durchgänge mit 25:23, 25:22 und 25:21 und belohnte sich mit einem glatten 3:0-Auswärtssieg. Als MVPs wurden Maya Lucia Kleinpeter (Eintracht Spontent Düsseldorf) und Benja Lensing (TV Waldgirmes) ausgezeichnet."
    ],
    "youtubeViews": 3296,
    "articleUrl": "https://www.giessener-allgemeine.de/sport/lokalsport/tv-waldgirmes-gelingt-glatter-sieg-bei-eintracht-duesseldorf-2-volleyball-bundesliga-pro-94185247.html",
    "articleLinks": [
      {
        "title": "Lokaler Nachbericht",
        "url": "https://www.giessener-allgemeine.de/sport/lokalsport/tv-waldgirmes-gelingt-glatter-sieg-bei-eintracht-duesseldorf-2-volleyball-bundesliga-pro-94185247.html"
      }
    ]
  },
  {
    "number": 3143,
    "matchId": 777354196,
    "weekday": "Samstag",
    "date": "07.03.2026",
    "time": "20:00",
    "home": "TV Waldgirmes",
    "away": "NawaRo Straubing",
    "score": "0:3",
    "ballPoints": "43:75",
    "sets": [
      "12:25",
      "22:25",
      "9:25"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/3e2e69fb-db9f-409d-acf1-994b5abddb6a/3143",
    "venue": "Sporthalle der Lahntalschule Atzbach",
    "spectators": 100,
    "duration": 60,
    "mvps": [
      {
        "team": "TV Waldgirmes",
        "name": "Leonie Amann",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=70434234"
      },
      {
        "team": "NawaRo Straubing",
        "name": "Amber de Tant",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308823&userId=751749162"
      }
    ],
    "rankAfter": 7,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780755770",
    "summary": [
      "Straubing ließ Waldgirmes im ersten Satz beim 25:12 kaum ins Spiel kommen. Nur der zweite Durchgang war bis zum 22:25 umkämpft; anschließend dominierte NawaRo erneut deutlich und beendete die Partie mit 25:9. Als MVPs wurden Leonie Amann (TV Waldgirmes) und Amber de Tant (NawaRo Straubing) ausgezeichnet."
    ],
    "videoUrl": "https://www.youtube.com/live/-YuWpuyfppI?si=0CpiXswcDwEXHOVK",
    "youtubeViews": 805,
    "articleLinks": [
      {
        "title": "Waldgirmes erhält eine Lehrstunde",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780755770"
      },
      {
        "title": "3:0-Sieg in Waldgirmes!",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780735171"
      },
      {
        "title": "Knifflige Auswärtsaufgabe",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780702983"
      }
    ]
  },
  {
    "number": 3148,
    "matchId": 777354203,
    "weekday": "Sonntag",
    "date": "22.03.2026",
    "time": "16:00",
    "home": "BayerVolleys Leverkusen",
    "away": "TV Waldgirmes",
    "score": "3:1",
    "ballPoints": "90:68",
    "sets": [
      "25:12",
      "25:15",
      "15:25",
      "25:16"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/a8d274ba-49ae-4645-8f80-436921a8a7af/3148",
    "venue": "Ostermann-Arena",
    "spectators": 288,
    "duration": 81,
    "mvps": [
      {
        "team": "BayerVolleys Leverkusen",
        "name": "Svenja Enning",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308933&userId=29160657"
      },
      {
        "team": "TV Waldgirmes",
        "name": "Emma Carlotta Dogu",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=685275014"
      }
    ],
    "rankAfter": 8,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780936950",
    "videoUrl": "https://www.youtube.com/watch?v=5d2UbtLz_-I",
    "summary": [
      "Leverkusen setzte Waldgirmes in den ersten beiden Sätzen stark unter Druck und gewann 25:12 sowie 25:15. Der TVW reagierte mit einem klaren 25:15, doch die BayerVolleys übernahmen im vierten Durchgang wieder die Kontrolle und siegten 3:1. Als MVPs wurden Svenja Enning (BayerVolleys Leverkusen) und Emma Carlotta Dogu (TV Waldgirmes) ausgezeichnet."
    ],
    "youtubeViews": 834,
    "articleLinks": [
      {
        "title": "Erleichterung nach 90 Minuten",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780936950"
      },
      {
        "title": "Volleys wollen Aufwärtstrend fortsetzen",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=780890170"
      }
    ]
  },
  {
    "number": 3156,
    "matchId": 777354282,
    "weekday": "Samstag",
    "date": "28.03.2026",
    "time": "19:00",
    "home": "TV Waldgirmes",
    "away": "TV Planegg-Krailling",
    "score": "0:3",
    "ballPoints": "51:75",
    "sets": [
      "20:25",
      "15:25",
      "16:25"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/78e04ba7-4cb4-44fa-84a5-5d63467e0d3d/3156",
    "venue": "Sporthalle der Lahntalschule Atzbach",
    "spectators": 120,
    "duration": 63,
    "mvps": [
      {
        "team": "TV Waldgirmes",
        "name": "Leonie Amann",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=70434234"
      },
      {
        "team": "TV Planegg-Krailling",
        "name": "Elisabeth Kettenbach",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309673&userId=59149633"
      }
    ],
    "rankAfter": 8,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781014868",
    "summary": [
      "Waldgirmes fand gegen das druckvolle Spiel von Planegg-Krailling keinen dauerhaften Zugriff. Nach einem noch umkämpften 20:25 zogen die Gäste davon und entschieden die folgenden Sätze mit 25:15 und 25:16 klar für sich. Als MVPs wurden Leonie Amann (TV Waldgirmes) und Elisabeth Kettenbach (TV Planegg-Krailling) ausgezeichnet."
    ],
    "videoUrl": "https://www.youtube.com/live/0U7HQppWtvc?si=JBSzsPGRX_EebxHu",
    "youtubeViews": 975,
    "articleLinks": [
      {
        "title": "Waldgirmes ohne Zugriff",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781014868"
      }
    ]
  },
  {
    "number": 3162,
    "matchId": 777354289,
    "weekday": "Samstag",
    "date": "11.04.2026",
    "time": "18:00",
    "home": "VfL Oythe",
    "away": "TV Waldgirmes",
    "score": "3:1",
    "ballPoints": "94:67",
    "sets": [
      "25:18",
      "19:25",
      "25:11",
      "25:13"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/cc85e256-5419-4ab0-8969-5697d2deef2e/3162",
    "venue": "SH Gymnasium Antonianum Vechta",
    "spectators": 266,
    "duration": 88,
    "mvps": [
      {
        "team": "VfL Oythe",
        "name": "Jacklyn Simms",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308853&userId=777997441"
      },
      {
        "team": "TV Waldgirmes",
        "name": "Maret Schlinkheider",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=775700577"
      }
    ],
    "rankAfter": 8,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781141558",
    "summary": [
      "Oythe erwischte den besseren Start und gewann die ersten beiden Sätze deutlich. Waldgirmes verkürzte mit einem starken 25:21, doch der VfL blieb im vierten Durchgang stabil und machte mit 25:23 den 3:1-Heimsieg perfekt. Als MVPs wurden Jacklyn Simms (VfL Oythe) und Maret Schlinkheider (TV Waldgirmes) ausgezeichnet."
    ],
    "videoUrl": "https://www.youtube.com/live/mzbLpZ_uojs?si=V5Ces3p9YWKo4GmM",
    "youtubeViews": 1569,
    "articleLinks": [
      {
        "title": "Oythe erfüllt Favoritenrolle",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781141558"
      },
      {
        "title": "VfL Oythe empfängt TV Waldgirmes",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781135350"
      }
    ]
  },
  {
    "number": 3169,
    "matchId": 777354332,
    "weekday": "Samstag",
    "date": "25.04.2026",
    "time": "19:00",
    "home": "DSHS SnowTrex Köln",
    "away": "TV Waldgirmes",
    "score": "0:3",
    "ballPoints": "73:81",
    "sets": [
      "27:29",
      "21:25",
      "25:27"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/f4e2d2a7-3191-4739-9e7d-26ae9407137d/3169",
    "venue": "Deutsche Sporthochschule Köln, Halle 22",
    "spectators": 310,
    "duration": 90,
    "mvps": [
      {
        "team": "DSHS SnowTrex Köln",
        "name": "Annika Stenchly",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776308895&userId=70003721"
      },
      {
        "team": "TV Waldgirmes",
        "name": "Leonie Amann",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=70434234"
      }
    ],
    "rankAfter": 8,
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781298348",
    "videoUrl": "https://www.youtube.com/watch?v=HU76cUZ11Bs",
    "summary": [
      "Das Duell in Köln war über drei Sätze ein Nervenspiel. Waldgirmes entschied den Auftakt erst mit 29:27, behauptete sich danach 25:21 und wehrte im dritten Durchgang den Kölner Satzgewinn erneut in der Verlängerung zum 27:25 ab. Als MVPs wurden Annika Stenchly (DSHS SnowTrex Köln) und Leonie Amann (TV Waldgirmes) ausgezeichnet."
    ],
    "youtubeViews": 809,
    "articleLinks": [
      {
        "title": "Finale Entscheidung vertagt",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781298348"
      },
      {
        "title": "Showdown um Platz 6",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781276636"
      },
      {
        "title": "Weiterer Spielbericht",
        "url": "https://www.dshs-snowtrex-koeln.de/finale-entscheidung-vertagt-dshs-snowtrex-koeln-bleibt-trotz-niederlage-in-der-pole-position-um-platz-6/"
      }
    ]
  },
  {
    "number": 3182,
    "matchId": 777354411,
    "weekday": "Samstag",
    "date": "02.05.2026",
    "time": "19:00",
    "home": "TV Waldgirmes",
    "away": "Neuseenland-Volleys Markkleeberg",
    "score": "3:1",
    "ballPoints": "99:82",
    "sets": [
      "24:26",
      "25:16",
      "25:18",
      "25:22"
    ],
    "statsUrl": "https://distributor.sams-score.de/scoresheet/pdf/ab457007-a6a4-435a-8b82-cf3c027e6e15/3182",
    "venue": "Sporthalle der Lahntalschule Atzbach",
    "spectators": 212,
    "duration": 98,
    "mvps": [
      {
        "team": "TV Waldgirmes",
        "name": "Leonie Amann",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309795&userId=70434234"
      },
      {
        "team": "Neuseenland-Volleys Markkleeberg",
        "name": "Franziska Nitsche",
        "url": "https://www.volleyball-bundesliga.de/popup/teamMember/teamMemberDetails.xhtml?teamId=776309559&userId=9958921"
      }
    ],
    "rankAfter": 8,
    "summary": [
      "Markkleeberg gewann den engen ersten Satz mit 26:24, doch Waldgirmes antwortete beim Saisonfinale entschlossen. Der TVW übernahm mit 25:16 und 25:18 die Kontrolle und brachte den vierten Satz mit 25:22 zum 3:1-Erfolg nach Hause. Als MVPs wurden Leonie Amann (TV Waldgirmes) und Franziska Nitsche (Neuseenland-Volleys Markkleeberg) ausgezeichnet."
    ],
    "videoUrl": "https://www.youtube.com/live/95rKYhDQ0_Q?si=AqiIMFN0-yC-eeYe",
    "articleUrl": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781383194",
    "articleLinks": [
      {
        "title": "Gelungenes Saisonfinale für Waldgirmes",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781383194"
      },
      {
        "title": "Freudbetonte Fanfahrt nach Hessen",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781378954"
      },
      {
        "title": "Saisonausklang in Waldgirmes",
        "url": "https://www.volleyball-bundesliga.de/popup/article/fullArticle.xhtml?articleId=781358698"
      }
    ],
    "youtubeViews": 1235
  }
];

games.forEach((game) => {
  const views = youtubeViews[String(game.number)];
  if (Number.isFinite(views)) game.youtubeViews = views;
});
