import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../sidebar/sidebar';   // ✅ ADD THIS

@Component({
  selector: 'app-transaction',
  standalone: true,

  imports: [
    CommonModule,
    ReactiveFormsModule,
    SidebarComponent     // ✅ ADD THIS
  ],

  templateUrl: './transaction.html',
  styleUrls: ['./transaction.css']
})
export class TransactionComponent implements OnInit {

form!: FormGroup;

constructor(private fb: FormBuilder) {}

ngOnInit(): void {

this.form = this.fb.group({

entryNumber:[{value:1001,disabled:true}],
transactionDate:[null,Validators.required],
transactionType:[{value:'Journal Entry',disabled:true}],
concept:['',[Validators.required,Validators.maxLength(300)]],
currency:['Pesos'],
exchangeRate:[{value:1,disabled:true}],
reference:[''],

totalDebits:[{value:0,disabled:true}],
totalCredits:[{value:0,disabled:true}],

accountCode:[''],
description:[{value:'',disabled:true}],
origin:['D'],
amount:[0],

transactions:this.fb.array([])

});


this.form.get('currency')?.valueChanges.subscribe(value=>{

if(value==='Pesos'){

this.form.get('exchangeRate')?.setValue(1);
this.form.get('exchangeRate')?.disable();

}
else{

this.form.get('exchangeRate')?.enable();

}

});

}

get transactions():FormArray{

return this.form.get('transactions') as FormArray;

}

addLine(){

const line=this.fb.group({

accountCode:this.form.get('accountCode')?.value,
description:this.form.get('description')?.value,
origin:this.form.get('origin')?.value,
amount:this.form.get('amount')?.value

});

this.transactions.push(line);

this.calculateTotals();

}
deleteLine(i: number) {

  this.transactions.removeAt(i);

  this.calculateTotals();

}
openAccountModal(){

this.showAccountModal=true;

}

closeAccountModal(){

this.showAccountModal=false;

}

selectAccount(acc:any){

this.form.patchValue({

accountCode:acc.code,
description:acc.desc

});

this.showAccountModal=false;

}

searchAccount(){

this.filteredAccounts=this.accounts.filter(a=>

a.code.includes(this.searchText) ||

a.desc.toLowerCase().includes(this.searchText.toLowerCase())

);

}

deleteTransaction() {

  // Clear all rows
  this.transactions.clear();

  // Reset General Data with defaults
  this.form.reset({

    entryNumber: 1001,
    transactionDate: null,
    transactionType: 'Journal Entry',
    concept: '',
    currency: 'Pesos',
    exchangeRate: 1,
    reference: '',
    totalDebits: 0,
    totalCredits: 0,
    accountCode: '',
    description: '',
    origin: 'D',
    amount: 0

  });

  // Disable fields again
  this.form.get('entryNumber')?.disable();
  this.form.get('transactionType')?.disable();
  this.form.get('exchangeRate')?.disable();
  this.form.get('totalDebits')?.disable();
  this.form.get('totalCredits')?.disable();

}

calculateTotals(){

let debit=0;
let credit=0;

this.transactions.controls.forEach(c=>{

const origin=c.get('origin')?.value;
const amount=+c.get('amount')?.value;

if(origin==='D') debit+=amount;
if(origin==='C') credit+=amount;

});

this.form.get('totalDebits')?.setValue(debit);
this.form.get('totalCredits')?.setValue(credit);

}

get difference(){

return this.form.get('totalDebits')?.value -
this.form.get('totalCredits')?.value;

}

save(){

if(this.difference!==0) return;

alert("PROCESS COMPLETED SUCCESSFULLY");

}
showAccountModal = false;

accounts = [
 {code:'1.01.01.01.001',desc:'ACTIVOS CORRIENTES'},
 {code:'1.01.01.01.002',desc:'CAJA'},
 {code:'1.01.01.01.003',desc:'BANCOS'}
];

filteredAccounts = [...this.accounts];
searchText = '';

}