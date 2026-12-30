
import "./AdminPage.css";
import { useState } from "react";

import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

import {
    Gauge,
    LineChart,
    PieChart,
    pieClasses,
    SparkLineChart,
} from "@mui/x-charts";

import { BarPlot } from "@mui/x-charts/BarChart";
import { LineHighlightPlot, LinePlot } from "@mui/x-charts/LineChart";
import { ChartsContainer } from "@mui/x-charts/ChartsContainer";
import { ChartsXAxis } from "@mui/x-charts/ChartsXAxis";
import { ChartsYAxis } from "@mui/x-charts/ChartsYAxis";
import { ChartsTooltip } from "@mui/x-charts/ChartsTooltip";
import { ChartsAxisHighlight } from "@mui/x-charts/ChartsAxisHighlight";

import type { AllSeriesType } from "@mui/x-charts/models";

import { Box, Stack, Typography } from "@mui/material";

gsap.registerPlugin(ScrollTrigger);

export default function AdminPage() {

    function DownloadIcon(props: React.SVGProps<SVGSVGElement>) {
        return (
            <svg viewBox="0 0 7.22 11.76" aria-hidden="true" {...props}>
                <title>Downloads</title>
                <g>
                    <polygon
                        points="4.59 4.94 4.59 0 2.62 0 2.62 4.94 0 4.94 3.28 9.53 7.22 4.94 4.59 4.94"
                        aria-label="Downloads icon"
                    />
                    <rect x="0.11" y="10.76" width="7" height="1" />
                </g>
            </svg>
        );
    }

    // LINE CHART DATA

    const uData = [4000, 3000, 2000, 2780, 1890, 2390, 3490];
    const pData = [2400, 1398, 9800, 3908, 4800, 3800, 4300];

    const xLabels = [
        "Page A",
        "Page B",
        "Page C",
        "Page D",
        "Page E",
        "Page F",
        "Page G",
    ];

    // WEEKLY DOWNLOADS DATA

    const weeks = [
        "Week 1",
        "Week 2",
        "Week 3",
        "Week 4",
        "Week 5",
        "Week 6",
        "Week 7",
    ];

    const downloads = [120, 250, 180, 400, 320, 500, 650];

    const [weekIndex, setWeekIndex] = useState<number | null>(null);

    const settings = {
        xAxis: {
            data: weeks,
            scaleType: "point" as const,
            id: "week-axis",
        },
    };

    // COMBINED BAR + LINE CHART DATA

    const alphabetStock = [
        { date: "2026-12-01", volume: 1200000, low: 180, high: 195 },
        { date: "2026-12-02", volume: 1800000, low: 185, high: 205 },
        { date: "2026-12-03", volume: 1500000, low: 190, high: 210 },
        { date: "2026-12-04", volume: 2200000, low: 188, high: 215 },
        { date: "2026-12-05", volume: 1900000, low: 195, high: 220 },
        { date: "2026-12-06", volume: 2500000, low: 200, high: 225 },
        { date: "2026-12-07", volume: 2100000, low: 205, high: 230 },
    ];

    const stockSeries: AllSeriesType[] = [
        {
            type: "bar",
            yAxisId: "volume",
            label: "Volume",
            color: "lightgray",
            data: alphabetStock.map((day) => day.volume),
            highlightScope: { highlight: "item" },
        },
        {
            type: "line",
            yAxisId: "price",
            color: "red",
            label: "Low",
            data: alphabetStock.map((day) => day.low),
            highlightScope: { highlight: "item" },
        },
        {
            type: "line",
            yAxisId: "price",
            color: "green",
            label: "High",
            data: alphabetStock.map((day) => day.high),
        },
    ];

    return (
        <main className="admin-container">

            <div className="admin-dashboard">

                <div className="admin-dashboard-container">

                    {/* DASHBOARD HEADER */}

                    <div className="dashboard-header">

                        {/* PIE CHART */}

                        <div className="item-1">

                            <PieChart
                                series={[
                                    {
                                        data: [
                                            { value: 40, label: "Electronics" },
                                            { value: 30, label: "Fashion" },
                                            { value: 10, label: "Groceries" },
                                            { value: 10, label: "Beauty" },
                                            { value: 10, label: "Home" },
                                        ],
                                        arcLabel: (item) => `${item.value}%`,
                                        arcLabelMinAngle: 20,
                                    },
                                ]}
                                sx={{
                                    [`& .${pieClasses.arcLabel}`]: {
                                        fill: "white",
                                        fontSize: 14,
                                        fontWeight: "bold",
                                        fontFamily: "cursive",
                                    },
                                }}
                            />

                        </div>

                        {/* GAUGE */}

                        <div className="item-2">

                            <Gauge
                                value={75}
                                sx={{
                                    width: "100%",
                                    height: "100%",
                                    fontFamily: "ui-serif",
                                    fontSize: 60,
                                    fontWeight: "bold",
                                }}
                            />

                        </div>

                        {/* WEEKLY DOWNLOADS */}

                        <div className="item-3">

                            <Box
                                onKeyDown={(event) => {
                                    switch (event.key) {
                                        case "ArrowLeft":
                                            setWeekIndex((p) =>
                                                p === null
                                                    ? weeks.length - 1
                                                    : (weeks.length + p - 1) % weeks.length
                                            );
                                            break;

                                        case "ArrowRight":
                                            setWeekIndex((p) =>
                                                p === null
                                                    ? 0
                                                    : (p + 1) % weeks.length
                                            );
                                            break;
                                    }
                                }}
                                onFocus={() => {
                                    setWeekIndex((p) => (p === null ? 0 : p));
                                }}
                                role="button"
                                aria-label="Showing weekly downloads"
                                tabIndex={0}
                                sx={{
                                    width: "100%",
                                    height: "100%",
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                }}
                            >

                                <Stack
                                    direction="column"
                                    sx={{ width: "100%", p: 2 }}
                                >

                                    <Typography
                                        sx={{
                                            color: "rgb(117, 117, 117)",
                                            fontWeight: 500,
                                            fontSize: "0.9rem",
                                            pt: 1,
                                        }}
                                    >

                                        <DownloadIcon
                                            fill="rgb(117, 117, 117)"
                                            width="8px"
                                            height="12px"
                                            style={{ marginRight: 8 }}
                                        />

                                        {weekIndex === null
                                            ? "Weekly Downloads"
                                            : weeks[weekIndex]}

                                    </Typography>

                                    <Stack
                                        direction="row"
                                        sx={{
                                            justifyContent: "space-between",
                                            alignItems: "flex-end",
                                            borderBottom:
                                                "solid 2px rgba(137, 86, 255, 0.2)",
                                        }}
                                    >

                                        <Typography
                                            sx={{
                                                fontSize: "1.25rem",
                                                fontWeight: 500,
                                            }}
                                        >
                                            {downloads[
                                                weekIndex ?? downloads.length - 1
                                            ].toLocaleString()}
                                        </Typography>

                                        <SparkLineChart
                                            height={40}
                                            width={195}
                                            data={downloads}
                                            area
                                            showHighlight
                                            color="rgb(137, 86, 255)"
                                            onHighlightedAxisChange={(axisItems) => {
                                                setWeekIndex(
                                                    axisItems[0]?.dataIndex ?? null
                                                );
                                            }}
                                            highlightedAxis={
                                                weekIndex === null
                                                    ? []
                                                    : [
                                                        {
                                                            axisId: "week-axis",
                                                            dataIndex: weekIndex,
                                                        },
                                                    ]
                                            }
                                            {...settings}
                                        />

                                    </Stack>

                                </Stack>

                            </Box>

                        </div>

                    </div>

                    {/* DASHBOARD MAIN */}

                    <div className="dashboard-main">

                        {/* ORIGINAL LINE CHART */}

                        <div className="item-1">

                            <Box
                                sx={{
                                    width: "100%",
                                    height: "100%",
                                }}
                            >

                                <LineChart
                                    series={[
                                        {
                                            data: pData,
                                            label: "Page Views",
                                            yAxisId: "leftAxisId",
                                        },
                                        {
                                            data: uData,
                                            label: "Unique Visitors",
                                            yAxisId: "rightAxisId",
                                        },
                                    ]}
                                    xAxis={[
                                        {
                                            scaleType: "point",
                                            data: xLabels,
                                            height: 28,
                                        },
                                    ]}
                                    yAxis={[
                                        {
                                            id: "leftAxisId",
                                            width: 50,
                                        },
                                        {
                                            id: "rightAxisId",
                                            position: "right",
                                        },
                                    ]}
                                />

                            </Box>

                        </div>

                        {/* COMBINED BAR + LINE CHART */}

                        <div className="item-2">

                            <Box
                                sx={{
                                    width: "100%",
                                    height: 400,
                                }}
                            >

                                <ChartsContainer
                                    series={stockSeries}
                                    xAxis={[
                                        {
                                            id: "date",
                                            data: alphabetStock.map(
                                                (day) => new Date(day.date)
                                            ),
                                            scaleType: "band",
                                            valueFormatter: (value) =>
                                                value.toLocaleDateString(),
                                            height: 48,
                                        },
                                    ]}
                                    yAxis={[
                                        {
                                            id: "price",
                                            scaleType: "linear",
                                            position: "left",
                                            width: 50,
                                        },
                                        {
                                            id: "volume",
                                            scaleType: "linear",
                                            position: "right",
                                            valueFormatter: (value) =>
                                                `${(value / 1000000).toLocaleString()}M`,
                                            width: 55,
                                        },
                                    ]}
                                >

                                    <ChartsAxisHighlight x="line" />

                                    <BarPlot />

                                    <LinePlot />

                                    <LineHighlightPlot />

                                    <ChartsXAxis
                                        label="Date"
                                        axisId="date"
                                        tickLabelStyle={{
                                            fontSize: 10,
                                        }}
                                    />

                                    <ChartsYAxis
                                        label="Stock Price (USD)"
                                        axisId="price"
                                        tickLabelStyle={{
                                            fontSize: 10,
                                        }}
                                    />

                                    <ChartsYAxis
                                        label="Volume"
                                        axisId="volume"
                                        tickLabelStyle={{
                                            fontSize: 10,
                                        }}
                                    />

                                    <ChartsTooltip />

                                </ChartsContainer>

                            </Box>

                        </div>

                    </div>

                </div>

            </div>

        </main>
    );
}
