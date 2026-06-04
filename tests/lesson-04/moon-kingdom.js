// Bai 1

function createCharacters() {

    let characters = [
        {name: "hai", level: 3, health: 300},
        {name: "mai", level: 2, health: 200},
        {name: "huong", level: 1, health: 500},
        {name: "minh", level: 2, health: 400}
    ];

    let charactersPowerUp = characters.map(cha => {
        return {
           name: cha.name.toUpperCase(),
           level: cha.level * 2,
           health: cha.health * 3
        };
    });

    console.log(charactersPowerUp);

    let possibleWinners = charactersPowerUp.filter(cha => cha.health > 1000);
    
    console.log(possibleWinners);
}   

createCharacters();

// Bai 2

function printLeaderboard() {

    let players = [
        {name: "chi", score: 2000},
        {name: "diep", score: 1000},
        {name: "tuan", score: 3000},
        {name: "quang", score: 2000},
        {name: "huy", score: 4000},
        {name: "hung", score: 5000},
    ];

    players.sort((a, b) => b.score - a.score);
    
    let createLeaderboard = players.map((player, num) => {
        let rank = num + 1;
        let medal = "   ";

        if (num === 0) medal = "🥇 ";
        else if (num === 1) medal = "🥈 ";
        else if (num === 2) medal = "🥉 ";

        return `${medal}${rank}. ${player.name} - ${player.score.toLocaleString()} pts`;
    });

        let result = createLeaderboard.join("\n");
        console.log(result);

        return result;
}

printLeaderboard();
