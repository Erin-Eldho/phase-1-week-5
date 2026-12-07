export {};

class BankAccount {
    readonly accountNumber: string;
    #hashPrivate: string = "JavaScript private field";
    
    constructor(
        accountNumber: string,
        private balance: number,
        public readonly owner: string
    ) {
        this.accountNumber = accountNumber;
    }
    
    getBalance(): number {
        return this.balance;
    }
    
    protected transfer(amount: number): void {
        this.balance -= amount;
    }
}

class SavingsAccount extends BankAccount {
    makeTransfer(amount: number): void {
        this.transfer(amount);
    }
}

const savingsAccount = new SavingsAccount(
    "ACC101",
    5000,
    "Erin"
);


console.log("Account Number:", savingsAccount.accountNumber);
console.log("Owner:", savingsAccount.owner);
console.log("Initial Balance:", savingsAccount.getBalance());
savingsAccount.makeTransfer(1000);
console.log("Balance After Transfer:", savingsAccount.getBalance());
console.log("Account Object:", savingsAccount);
