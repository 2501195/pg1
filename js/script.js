let STORAGE_KEY = 'workout_records';

document.addEventListener('DOMContentLoaded', () => {
    let addBtn = document.getElementById('addBtn');
    
    if (addBtn) {
        addBtn.addEventListener('click', () => {
            let nameInput = document.getElementById('trainingName');
            let setInput = document.getElementById('setCount');

            let name = nameInput.value.trim();
            let set = setInput.value.trim();

            if (!name || !set)
            {
                alert("種目名とセット数を入力してください");
                return;
            }

            let newRecord = {
                name: name,
                set: set,
                date: new Date().toLocaleDateString()
            };

            let records = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
            records.push(newRecord);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(records));

            window.location.href = 'record.html';
        });
    }

    if (window.location.pathname.includes('record.html')) {
        let container = document.querySelector('.container');
        let records = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        
        let listContainer = document.createElement('div');
        listContainer.style.marginTop = '20px';

        if (records.length === 0)
        {
            listContainer.innerHTML = '<p style="text-align:center;">記録がまだありません</p>';
        }
        else{
            records.reverse().forEach(data => {
                let card = document.createElement('div');
                card.style.cssText = `
                    background: #444;
                    padding: 15px;
                    border-radius: 8px;
                    margin-bottom: 10px;
                    border-left: 5px solid #F00000;
                `;
                card.innerHTML = `
                    <div style="font-size: 0.8rem; color: #bbb;">${data.date}</div>
                    <div style="font-weight: bold; font-size: 1.2rem;">${data.name}</div>
                    <div style="color: #F00000;">${data.set}</div>
                `;
                listContainer.appendChild(card);
            });
        }

        let footer = document.querySelector('small');
        container.insertBefore(listContainer, footer);
    }
});

if (window.location.pathname.includes('graph.html')) {
    let records = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    let ctx = document.getElementById('myChart');

    if (ctx && records.length > 0)
    {
        let labels = records.map(r => r.date);
        let dataValues = records.map(r => parseInt(r.set) || 0);

        new Chart(ctx, {
            type: 'line',
            data:
            {
                labels: labels,
                datasets:
                [{
                    label: 'トレーニング量',
                    data: dataValues,
                    borderColor: '#F00000',
                    backgroundColor: 'rgba(240, 0, 0, 0.2)',
                    borderWidth: 3,
                    tension: 0.3
                }]
            },
            options:
            {
                scales:
                {
                    y:
                    { 
                        beginAtZero: true, 
                        grid: { color: '#555' },
                        ticks: { color: '#f5f5f5' }
                    },
                    x:
                    { 
                        grid: { color: '#555' },
                        ticks: { color: '#f5f5f5' }
                    }
                },
                plugins:
                {
                    legend: { labels: { color: '#f5f5f5' } }
                }
            }
        });
    }
    else if (ctx)
    {
        ctx.parentNode.innerHTML = '<p style="text-align:center;">データがないためグラフを表示できません</p>';
    }
}