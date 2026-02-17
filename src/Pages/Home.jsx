import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios';
import './Home.css';

import api from '../services/Api';



const Home = () => {
    const [games, setgames] = useState([]);
    const [loading, setLoading] = useState(true)

    const today = new Date();
    const yesterday = new Date(today);

    const endDate = today.toLocaleDateString("sv-SE", {
        timeZone: 'America/Sao_Paulo'
    });

    yesterday.setDate(today.getDate() - 1);

    const startDate = yesterday.toLocaleDateString("sv-SE", {
        timeZone: 'America/Sao_paulo'
    });

    const gamesToday = games.filter(
        game => game.date.startsWith(endDate)
    );

    const gamesYesterday = games.filter(
        game => game.date.startsWith(startDate)
    );



    useEffect(() => {
        async function getGames(params) {
            try {
                const response = await api.get(`/games?start_date=${startDate}&end_date=${endDate}`);
                const data = await response.data;

                setgames(data.data);

            } catch (error) {
                console.log("Erro ao buscar jogos", error);
            } finally {
                setLoading(false);
            }

        }
        getGames();

    }, []);

    function formatGameHour(dateString) {
        const date = new Date(dateString);

        return date.toLocaleTimeString("sv-SE", {
            hour: "2-digit",
            minute: "2-digit",
            timeZone: 'America/Sao_Paulo'
        });
    }


    function gamesStatus(status, date) {
        if (status === 'Final') {
            return { label: "Final", color: 'red' };
        }

        if (status.includes('Qtr')) {
            return { label: `🔴 ${status}`, color: '#16a34a' };
        }

        if(status === 'Halftime'){
            return{ label: 'Intervalo', color: 'dimgrey'}
        }

        return {
            label: formatGameHour(date),
            color: '#1976d2'
        }
        
    }
    

    if (loading) {
        return <p>Carregando...</p>;
    }


    return (
        <div className='container'>
            <h1>Resultados NBA</h1>

            <section>
                <h2>Jogos em andamento</h2>
                
            </section>
            
            <section>
                <h2>🏀 Jogos de Hoje</h2>
                {gamesToday.length === 0 && <p>Não há jogos hoje hooper</p>}

                <div className='games-today'>
                    {gamesToday.map(game => (
                        
                            <div key={game.id} className='card-games'>
                                <span
                                    className='status'
                                    style={{
                                        backgroundColor: gamesStatus(game.status, game.datetime).color,
                                        color: "white",
                                        padding: "4px 8px",
                                        borderRadius: "6px",
                                    }}
                                >
                                    {gamesStatus(game.status, game.datetime).label}
                                </span>
                                <p>
                                    {game.home_team.full_name} {game.home_team_score} x{" "}
                                    {game.visitor_team_score} {game.visitor_team.full_name}
                                </p>
                            </div>
                        
                    ))}
                </div>
            </section>

            {/* JOGOS DE ONTEM */}
            <section>
                <h2>⏪ Jogos de Ontem</h2>

                {gamesYesterday.length === 0 && (
                    <p>Não houve jogos ontem</p>
                )}

                <div className="games-today">
                    {gamesYesterday.map(game => (
                        <div key={game.id} className='card-games'>
                            <span
                                className='status'
                                style={{
                                    backgroundColor: gamesStatus(game.status).color,
                                    color: "white",
                                    padding: "4px 8px",
                                    borderRadius: "6px",
                                }}
                            >
                                {gamesStatus(game.status).label}
                            </span>

                            <p>
                                {game.home_team.full_name} {game.home_team_score} x{" "}
                                {game.visitor_team_score} {game.visitor_team.full_name}
                            </p>
                            
                        </div>
                    ))}
                </div>
            </section>


        </div>
    )
}

export default Home