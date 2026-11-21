
export default async function handler(req, res) {
    try {
        const params = new URLSearchParams({
            apikey: process.env.OMDB_API_KEY
        })

        if (req.query.s) {
            params.set('s', req.query.s)
        }

        if (req.query.i) {
            params.set('i', req.query.i)
        }

        if (req.query.type) {
            params.set('type', req.query.type)
        }

        const response = await fetch(
            `https://www.omdbapi.com/?${params}`
        )

        const data = await response.json()

        res.status(200).json(data)

    } catch (error) {
        res.status(500).json({ error: 'Something went wrong' })
    }
}
