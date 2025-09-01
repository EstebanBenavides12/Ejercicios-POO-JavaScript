class CuentaBancaria {
  #saldo;

  constructor(saldoInicial) {
    this.#saldo = saldoInicial;
  }

  get saldo() {
    return this.#saldo;
  }

  depositar(monto) {
    this.#saldo += monto;
  }

  retirar(monto) {
    if (monto <= this.#saldo) {
      this.#saldo -= monto;
      console.log(`Retiro exitoso. Saldo actual: ${this.#saldo}`);
    } else {
      console.log("Fondos insuficientes.");
    }
  }
}

// Ejemplo
const cuenta = new CuentaBancaria(1000);
cuenta.depositar(500);
cuenta.retirar(200);
console.log("Saldo final:", cuenta.saldo);
