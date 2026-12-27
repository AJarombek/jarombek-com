/**
 * Code written statistics for Svelte.
 * @author Andrew Jarombek
 * @since 12/27/2026
 */

connection = new Mongo();
db = connection.getDB("jarombekcom");

db.statistics.remove({name: "Svelte"});

db.statistics.insertOne({
    name: "Svelte",
    first_year: 2025,
    color: "#ff3e00",
    lines: [
        /* 2014 */ null,
        /* 2015 */ null,
        /* 2016 */ null,
        /* 2017 */ null,
        /* 2018 */ null,
        /* 2019 */ null,
        /* 2020 */ null,
        /* 2021 */ null,
        /* 2022 */ null,
        /* 2023 */ null,
        /* 2024 */ null,
        /* 2025 */ 256,
        /* 2026 */ 2936,
    ],
    rank: [
        /* 2014 */ null,
        /* 2015 */ null,
        /* 2016 */ null,
        /* 2017 */ null,
        /* 2018 */ null,
        /* 2019 */ null,
        /* 2020 */ null,
        /* 2021 */ null,
        /* 2022 */ null,
        /* 2023 */ null,
        /* 2024 */ null,
        /* 2025 */ 18,
        /* 2026 */ 9,
    ]
});
