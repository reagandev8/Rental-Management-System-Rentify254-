const mongoose = require('mongoose');

async function run() {
    await mongoose.connect('mongodb+srv://kisumuboy4_db_user:VVM7MojC4xjAV17A@cluster0.ukyioqn.mongodb.net/?appName=Cluster0');
    const db = mongoose.connection.db;
    const collections = await db.listCollections().toArray();
    console.log("Collections:", collections.map(c => c.name));
    for (const c of collections) {
        if (c.name === 'users') {
            console.log("Users options:", JSON.stringify(c.options, null, 2));
        }
    }
    process.exit(0);
}
run().catch(console.error);
