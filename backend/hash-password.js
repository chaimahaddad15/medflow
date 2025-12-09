// hash-password.js
const bcrypt = require('bcryptjs');
const readline = require('readline');

const SALT_ROUNDS = 10;

// Si le mot de passe est fourni en argument : node hash-password.js myPassword
const argPassword = process.argv[2];

async function hashAndPrint(password) {
  try {
    const hashed = await bcrypt.hash(password, SALT_ROUNDS);
    console.log('\nMot de passe (clair) :', password);
    console.log('Hachage bcrypt       :', hashed);
  } catch (err) {
    console.error('Erreur lors du hachage :', err);
    process.exit(1);
  }
}

if (argPassword) {
  hashAndPrint(argPassword);
} else {
  // Sinon prompt basique (l'entrée sera visible)
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  rl.question('Entrer le mot de passe : ', (answer) => {
    rl.close();
    hashAndPrint(answer);
  });
}
