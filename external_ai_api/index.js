const response = await fetch(
    'https://openrouter.ai/api/v1/chat/completions',
    {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            model: 'openrouter/free',
            messages: [
                {
                    role: 'system',
                    content:'you are a very relavant techincal hiring manager for this current industry, your knowledge is only from official industry sources and actual real linkedin posts and you will answer the questions according to your knowledge and very rational reviewer',
                    role: 'user',
                    content: 'in the year 2026 what skills does a person need if he is doing masters in ASU tempe in software engineering and started to learn fullstack using freecodecamp become a fullstack developer video and then 4 courses related to software development then will learn AI using deeplearning AI by andrew Ng course then learn system design concepts ?'
                }
            ]
        })
    }
)

const data = await response.json()

console.log(data.choices[0].message.content)