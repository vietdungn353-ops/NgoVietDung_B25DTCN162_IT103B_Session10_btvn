const teamHistory = [
    {
        name: "Messi",
        position: "Forward",
        nationality: "Argentina",
        seasons: {
            "2022-2023": { matches: 34, goals: 21, assists: 14, yellowCards: 3 },
            "2023-2024": { matches: 32, goals: 25, assists: 15, yellowCards: 2 },
            "2024-2025": { matches: 28, goals: 18, assists: 12, yellowCards: 1 }
        }
    },
    {
        name: "Ronaldo",
        position: "Forward",
        nationality: "Portugal",
        seasons: {
            "2022-2023": { matches: 38, goals: 28, assists: 8, yellowCards: 5 },
            "2023-2024": { matches: 35, goals: 25, assists: 10, yellowCards: 4 },
            "2024-2025": { matches: 30, goals: 22, assists: 9, yellowCards: 3 }
        }
    }
];

const generatePlayerSeasonReport = (playerName, teamHistory) => {
    const player = teamHistory.find(item => item.name === playerName);

    if (!player) {
        console.log(`Không tìm thấy cầu thủ ${playerName}`);
        return;
    }

    let totalMatches = 0;
    let totalGoals = 0;
    let totalAssists = 0;
    let totalYellowCards = 0;

    let bestSeason = "";
    let bestGoals = 0;
    let bestAssists = 0;

    for (let season in player.seasons) {
        const data = player.seasons[season];

        totalMatches += data.matches;
        totalGoals += data.goals;
        totalAssists += data.assists;
        totalYellowCards += data.yellowCards;

        if (
            data.goals > bestGoals ||
            (data.goals === bestGoals && data.assists > bestAssists)
        ) {
            bestGoals = data.goals;
            bestAssists = data.assists;
            bestSeason = season;
        }
    }

    const avgGoals = Number((totalGoals / totalMatches).toFixed(2));
    const avgAssists = Number((totalAssists / totalMatches).toFixed(2));

    console.log("{");
    console.log(`  name: "${player.name}",`);
    console.log(`  position: "${player.position}",`);
    console.log(`  nationality: "${player.nationality}",`);
    console.log("  careerStats: {");
    console.log(`    totalMatches: ${totalMatches},`);
    console.log(`    totalGoals: ${totalGoals},`);
    console.log(`    totalAssists: ${totalAssists},`);
    console.log(`    totalYellowCards: ${totalYellowCards},`);
    console.log(`    averageGoalsPerMatch: ${avgGoals},`);
    console.log(`    averageAssistsPerMatch: ${avgAssists},`);
    console.log("    bestSeason: {");
    console.log(`      season: "${bestSeason}",`);
    console.log(`      goals: ${bestGoals},`);
    console.log(`      assists: ${bestAssists}`);
    console.log("    }");
    console.log("  }");
    console.log("}");
};

generatePlayerSeasonReport("Messi", teamHistory);