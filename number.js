export default async function handler(req, res) {
    const { number } = req.query;

    if (!number) {
        return res.status(400).json({
            status: false,
            message: "Number is required",
            developer: "@Pragyan0001"
        });
    }

    try {
        const response = await fetch(`https://all.proportalxc.workers.dev/number?number=${number}`);
        const data = await response.json();

        res.status(200).json({
            developer: "@Pragyan0001",
            success: true,
            result: data
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "API error",
            developer: "@Pragyan0001"
        });
    }
}