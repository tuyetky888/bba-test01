
function findPairsDivisibleby17() {
    
    let count = 0;
        for (let i = 1; i <= 100; i++){
            for (let j = i; j <= 100; j++){
                if ((i+j)%17 === 0) {
                    count = count + 1;
                    console.log(`${i}+${j}`);
                }
            }
        }
        console.log(`\nTổng cộng: ${count} cặp`);
}

findPairsDivisibleby17();
