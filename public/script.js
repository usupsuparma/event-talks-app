document.addEventListener('DOMContentLoaded', () => {
    const scheduleContainer = document.getElementById('schedule');
    const searchInput = document.getElementById('categorySearch');
    let allTalks = [];

    // Fetch talks from the server
    async function fetchTalks() {
        try {
            const response = await fetch('/api/talks');
            if (!response.ok) throw new Error('Failed to fetch talks');
            allTalks = await response.json();
            renderTalks(allTalks);
        } catch (error) {
            console.error('Error:', error);
            scheduleContainer.innerHTML = `<div class="error">Error loading schedule: ${error.message}</div>`;
        }
    }

    // Render talks to the DOM
    function renderTalks(talksToRender) {
        if (talksToRender.length === 0) {
            scheduleContainer.innerHTML = '<div id="loader">No talks found matching those categories.</div>';
            return;
        }

        scheduleContainer.innerHTML = ''; // Clear previous content

        talksToRender.forEach(talk => {
            const talkCard = document.createElement('div');
            const isBreak = talk.id === 0;
            talkCard.className = `talk-card ${isBreak ? 'break' : ''}`;

            const speakerHtml = talk.speakers.length > 0 
                ? `<div class="talk-speakers">by ${talk.speakers.join(' & ')}</div>` 
                : '';

            const categoryHtml = talk.category.map(cat => 
                `<span class="category-tag">${cat}</span>`
            ).join('');

            talkCard.innerHTML = `
                <div class="talk-time">
                    <span class="start">${talk.startTime}</span>
                    <span class="end">${talk.endTime}</span>
                </div>
                <div class="talk-content">
                    <h3 class="talk-title">${talk.title}</h3>
                    ${speakerHtml}
                    <p class="talk-description">${talk.description}</p>
                    <div class="talk-categories">
                        ${categoryHtml}
                    </div>
                </div>
            `;
            scheduleContainer.appendChild(talkCard);
        });
    }

    // Filter talks based on category search
    function handleSearch() {
        const query = searchInput.value.toLowerCase().trim();
        
        if (!query) {
            renderTalks(allTalks);
            return;
        }

        const filtered = allTalks.filter(talk => {
            // Check if any category matches the query
            const hasCategoryMatch = talk.category.some(cat => 
                cat.toLowerCase().includes(query)
            );
            
            // Allow searching for "break" or "lunch" specifically
            const isBreakMatch = (talk.id === 0) && ("break".includes(query) || "lunch".includes(query));

            return hasCategoryMatch || isBreakMatch;
        });

        renderTalks(filtered);
    }

    // Add event listener for real-time search
    searchInput.addEventListener('input', handleSearch);

    // Initial fetch
    fetchTalks();
});
