class BankAccount {
    balance;
    owner;
    accountNumber;
    #hashPrivate = "JavaScript private field";
    constructor(accountNumber, balance, owner) {
        this.balance = balance;
        this.owner = owner;
        this.accountNumber = accountNumber;
    }
    getBalance() {
        return this.balance;
    }
    transfer(amount) {
        this.balance -= amount;
    }
}
class SavingsAccount extends BankAccount {
    makeTransfer(amount) {
        this.transfer(amount);
    }
}
const savingsAccount = new SavingsAccount("ACC101", 5000, "Erin");
console.log("Account Number:", savingsAccount.accountNumber);
console.log("Owner:", savingsAccount.owner);
console.log("Initial Balance:", savingsAccount.getBalance());
savingsAccount.makeTransfer(1000);
console.log("Balance After Transfer:", savingsAccount.getBalance());
console.log("Account Object:", savingsAccount);
export {};
