
const svg = d3.select("#chart")
    .append("svg")
    .attr("width", 800)
    .attr("height", 450);

d3.csv("population-unwpp.csv").then(data => {

    data = data.filter(d =>
        ["Africa", "Asia", "Europe", "North America", "South America", "Oceania"].includes(d.entity)
    );

    data.forEach(d => {
        d.year = +d.year;
        d.population = +d.population__sex_all__age_all__variant_estimates;
    });

    const x = d3.scaleBand()
        .domain(["Africa", "Asia", "Europe", "North America", "South America", "Oceania"])
        .range([110, 780])
        .padding(0.3);

    const y = d3.scaleLinear()
        .domain([0, 5000000000])
        .range([380, 30]);

    svg.append("g")
        .attr("transform", "translate(0,380)")
        .call(d3.axisBottom(x));

    svg.append("g")
        .attr("transform", "translate(110,0)")
        .call(d3.axisLeft(y).tickFormat(d3.format(".1s")));

    const tooltip = d3.select("#tooltip");

    function updateChart(year) {

        const selectedData = data.filter(d => d.year === year);

        d3.select("#selectedYear")
            .text("Population Comparison: " + year);

        svg.selectAll("rect")
            .data(selectedData, d => d.entity)
            .join("rect")
            .attr("x", d => x(d.entity))
            .attr("width", x.bandwidth())
            .attr("fill", "#016FCA")
            .on("mouseover", function(event, d) {

                d3.select(this).attr("fill", "#3DC6C3");

                tooltip
                    .style("display", "block")
                    .html(
                        "<strong>" + d.entity + "</strong><br>" +
                        "Year: " + d.year + "<br>" +
                        "Population: " + d3.format(",")(d.population)
                    );
            })
            .on("mousemove", function(event) {

                tooltip
                    .style("left", (event.pageX + 15) + "px")
                    .style("top", (event.pageY - 30) + "px");
            })
            .on("mouseout", function() {

                d3.select(this).attr("fill", "#016FCA");

                tooltip.style("display", "none");
            })
            .transition()
            .duration(500)
            .attr("y", d => y(d.population))
            .attr("height", d => 380 - y(d.population));
    }

    const years = [1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020, 2023];

    d3.select("#years")
        .selectAll("button")
        .data(years)
        .join("button")
        .text(d => d)
        .on("click", function(event, year) {
            updateChart(year);
        });

    updateChart(2023);

});
