import SuperheroesRepository from '../repository/superheroesRepository.mjs';

const repository = new SuperheroesRepository();

// 1. Obtener un superhéroe específico por su ID
export function obtenerSuperheroePorId(id) {
    const superheroes = repository.obtenerTodos(); 
    return superheroes.find(hero => hero.id === id); 
}

// 2. Buscar superhéroes que coincidan con un atributo y valor 
export function buscarSuperheroesPorAtributo(atributo, valor) {
    const superheroes = repository.obtenerTodos(); 
    return superheroes.filter(hero => 
        String(hero[atributo]).toLowerCase().includes(valor.toLowerCase()) 
    );
}

// 3. Filtro especial: Mayores de 30, de la Tierra y con 2+ poderes 
export function obtenerSuperheroesMayoresDe30() {
    const superheroes = repository.obtenerTodos();
    return superheroes.filter(hero => 
        hero.edad > 30 && 
        hero.planetaOrigen === 'Tierra' && 
        hero.poder.length >= 2 
    );
}