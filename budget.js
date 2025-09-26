// Budget Helper Project

// Function Declarations
const addIncome = (amount, source="Misc") => {
   console.log(`Income of $${amount} received from ${source}.`);
   return amount; // return number
};

const addExpense = (amount, category) => {
   console.log(`Expense of $${amount} paid for ${category}.`);
   return amount; // return number
};

// Return Values and Calculations
const calculateBalance = (income, expenses) => {
   return income - expenses;
};

const savingsGoal = (income, expenses, goalAmount=1000) => {
   const balance = calculateBalance(income, expenses);

   if (balance >= goalAmount) {
      console.log(`Congratulations! You've reached your savings goal! Balance: $${balance}`);
      return balance;
   } else {
      console.log(`$${goalAmount - balance} more until you reach your savings goal. Current balance: $${balance}`);
      return balance;
   }
};

// Function Expression
const averageExpense = function (expense1, expense2, expense3) {
   const avg = (expense1 + expense2 + expense3) / 3;
   console.log(`Average expense is $${avg}.`);
   return avg;
};

// Arrow Functions
const quickTax = income => {
   const tax = income * 0.2; // 20% Tax
   return tax;
};

const doubleSavings = amount => {
   return amount * 2;
};

// Example Run
const income = addIncome(1450, "Job");
const expenses = addExpense(750, "Bills");

const balance = calculateBalance(income, expenses);
const finalBalance = savingsGoal(income, expenses);

averageExpense(250, 178, 400);

const tax = quickTax(income);
console.log(`Quick tax on income: $${tax}`);

console.log(`If you doubled your savings, you'd have $${doubleSavings(finalBalance)}.`);