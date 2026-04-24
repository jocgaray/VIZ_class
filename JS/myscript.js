// Excercise
//d3.csv("https://raw.githubusercontent.com/chumo/Data2Serve/master/transition_clusters.csv",d3.autoType)
d3.csv("https://raw.githubusercontent.com/chumo/Data2Serve/master/transition_clusters.csv")
.then(function(data){
    var circles = d3.select('svg')
                .selectAll()
                .data(data);

    circles.join("circle")
            .attr("cx", d => d.Xi)
            .attr("cy", d => d.Yi)
            .attr("r", 5)
            .attr("fill", d => d.color)
            .transition()
            .duration(3000)
            .delay(1000)
            .ease(d3.easeLinear)
            .attr("cx", d => d.Xf)
            .attr("cy", d => d.Yf)
            .attr("r", 5)
            .attr("fill", d => d.color); 
}) 
