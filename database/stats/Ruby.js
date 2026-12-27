/**
 * Code written statistics for Ruby.
 * @author Andrew Jarombek
 * @since 12/27/2026
 */

connection = new Mongo();
db = connection.getDB("jarombekcom");

db.statistics.remove({name: "Ruby"});

db.statistics.insertOne({
    name: "Ruby",
    first_year: 2016,
    color: "#701516",
    lines: [
        /* 2014 */ null,
        /* 2015 */ null,
        /* 2016 */ 182,
        /* 2017 */ 10,
        /* 2018 */ 0,
        /* 2019 */ 10,
        /* 2020 */ 28,
        /* 2021 */ 6,
        /* 2022 */ 0,
        /* 2023 */ 23,
        /* 2024 */ 10,
        /* 2025 */ 408,
        /* 2026 */ 708,
    ],
    rank: [
        /* 2014 */ null,
        /* 2015 */ null,
        /* 2016 */ 13,
        /* 2017 */ 22,
        /* 2018 */ 33,
        /* 2019 */ 31,
        /* 2020 */ 41,
        /* 2021 */ 34,
        /* 2022 */ 33,
        /* 2023 */ 32,
        /* 2024 */ 27,
        /* 2025 */ 17,
        /* 2026 */ 15,
    ]
});
