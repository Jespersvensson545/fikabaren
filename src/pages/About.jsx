import { Bar, Line } from 'react-chartjs-2'
import {
    Chart as ChartJS,
    BarController,
    BarElement,
    LineController,
    LineElement,
    PointElement,
    CategoryScale,
    LinearScale,
    Legend,
    Tooltip
} from 'chart.js'

// Registrera bara det som stapel- och linjediagrammet behöver, i stället för chart.js/auto
ChartJS.register(
    BarController,
    BarElement,
    LineController,
    LineElement,
    PointElement,
    CategoryScale,
    LinearScale,
    Legend,
    Tooltip
)

const team = [
    {
        name: 'Birgitta Lind',
        role: 'Grundare & bagare',
        image: '/images/about/team-1-400.webp'
    },
    {
        name: 'Jonas Ek',
        role: 'Konditor',
        image: '/images/about/team-2-400.webp'
    },
    {
        name: 'Amira Haddad',
        role: 'Barista',
        image: '/images/about/team-3-400.webp'
    },
    {
        name: 'Pelle Sundin',
        role: 'Kafévärd',
        image: '/images/about/team-4-400.webp'
    }
]

const years = ['2019', '2020', '2021', '2022', '2023', '2024', '2025']

export default function About() {
    return (
        <div className="page">
            <div className="page-title">Om Fikabaren</div>
            <img
                src="/images/about/interior-1200.webp"
                width={1200}
                height={800}
                className="about-hero"
                fetchPriority="high"
                alt="Interiören på Fikabaren"
            />

            <div className="about-text">
                <p>
                    Fikabaren startades 1998 av Birgitta Lind i en gammal
                    mjölkbutik. Det som började med en ugn och tre sorters
                    bullar har vuxit till ett av stadens mest älskade kaféer.
                </p>
                <p>
                    Vi tror på enkla råvaror, långa jäsningar och att fika är
                    något man ska ta sig tid för. Därför har vi inga take
                    away-muggar i plast och vi skänker allt som blir över till
                    det lokala härbärget.
                </p>
            </div>

            <h3>Fikabaren i siffror</h3>
            <div className="charts">
                <div className="chart">
                    <Bar
                        aria-label="Bakade kanelbullar i tusental: 2019: 42, 2020: 38, 2021: 51, 2022: 64, 2023: 71, 2024: 80, 2025: 92."
                        data={{
                            labels: years,
                            datasets: [
                                {
                                    label: 'Bakade kanelbullar (tusental)',
                                    data: [42, 38, 51, 64, 71, 80, 92],
                                    backgroundColor: '#c7a17a'
                                }
                            ]
                        }}
                    />
                </div>
                <div className="chart">
                    <Line
                        aria-label="Koppar kaffe per dag: 2019: 180, 2020: 120, 2021: 210, 2022: 260, 2023: 300, 2024: 320, 2025: 355."
                        data={{
                            labels: years,
                            datasets: [
                                {
                                    label: 'Koppar kaffe per dag',
                                    data: [180, 120, 210, 260, 300, 320, 355],
                                    borderColor: '#6b4226'
                                }
                            ]
                        }}
                    />
                </div>
            </div>

            <h3>Vi som jobbar här</h3>
            <div className="team">
                {team.map((m) => (
                    <div key={m.name} className="team-member">
                        <img
                            src={m.image}
                            width={400}
                            height={400}
                            loading="lazy"
                            alt={m.name}
                        />
                        <div className="team-name">{m.name}</div>
                        <div className="muted">{m.role}</div>
                    </div>
                ))}
            </div>
        </div>
    )
}
