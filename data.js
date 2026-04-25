//1st problem //

/*function sumDistinct(set1, set2) {
var sum = 0;

  // Check elements in set1 not in set2
for (var i = 0; i < set1.length; i++) {
    if (!set2.includes(set1[i])) {
    sum += set1[i];
    }
}

  // Check elements in set2 not in set1
for (var i = 0; i < set2.length; i++) {
    if (!set1.includes(set2[i])) {
    sum += set2[i];
    }
}

return sum;
}

const set1 = [3, 1, 7, 9];
const set2 = [2, 4, 1, 9, 3];
console.log(sumDistinct(set1, set2));*/


// 2nd problem 



function dot_product(v1, v2, result) {
    result.ps = 0;
    for (var i = 0; i < v1.length; i++) {
        result.ps += v1[i] * v2[i];
    }
}

function checkOrthogonality(pairs) {
    for (var i = 0; i < pairs.length; i++) {
        var v1 = pairs[i][0];
        var v2 = pairs[i][1];
        var result = { ps: 0 }; 

        dot_product(v1, v2, result);

        if (result.ps === 0) {
            console.log(`Vectors ${i + 1} are orthogonal.`);
        } else {
            console.log(`Vectors ${i + 1} are not orthogonal. Dot product: ${result.ps}`);
        }
    }
}







