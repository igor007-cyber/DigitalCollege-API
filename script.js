
        const root = document.getElementById("root");

        async function fetchData() {
            const dataFetch = await fetch("https://rickandmortyapi.com/api/character?page=1")
            const data = await dataFetch.json();

            return data
        }

        async function render() {
            const data = await fetchData()
            data.results.forEach(character => {
                root.innerHTML += renderItem(character)
            });
            console.log(data)
        }

        function renderItem(item){
            return `
            <li class="card">
                <img class="avatar" src="${item.image}" alt="Imagem do personagem Gotron">

                <div class="content">
                    <h2 class="name">${item.name}</h2>

                    <p><strong>Status:</strong> ${item.status}</p>
                    <p><strong>Species:</strong> ${item.species}</p>
                    <p><strong>Type:</strong> ${item.type}</p>
                    <p><strong>Gender:</strong> ${item.gender}</p>
                </div>
            </li>
            `
        }
        render()

