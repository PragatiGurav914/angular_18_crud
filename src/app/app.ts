import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { EmployeeModel } from './Employee';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App { 
  employeeObj:EmployeeModel=new EmployeeModel();
  employeeList:EmployeeModel[]=[];
  // protected readonly title = signal('angular_18_crud');
employeeform:FormGroup=new FormGroup({});
constructor(){
  this.createForm();
  debugger;
  // this.employeeform=new FormGroup({})
  const oldData=localStorage.getItem("EmpData");
  if(oldData!=null){
    const parseData=JSON.parse(oldData);
    this.employeeList=parseData;
  }
}

reset(){
  this.employeeObj=new EmployeeModel()
  this.createForm()
}

createForm(){
     this.employeeform=new FormGroup({
     emp_ID:new FormControl(this.employeeObj.emp_ID),
     name:new FormControl(this.employeeObj.name,[Validators.required]),
     city:new FormControl(this.employeeObj.city),
     contactno:new FormControl(this.employeeObj.contactno,[Validators.required,Validators.minLength(10)]),
     emailId:new FormControl(this.employeeObj.emailId),
     address:new FormControl(this.employeeObj.address),
     state:new FormControl(this.employeeObj.state),
    
    })
    
 
}
onSave(){
  debugger;
  const oldData=localStorage.getItem("EmpData");
  if(oldData!=null){
    const parserData=JSON.parse(oldData);
  this.employeeform.controls['emp_ID'].setValue(parserData.length+1);
  this.employeeList.unshift(this.employeeform.value);


}else{
   this.employeeList.unshift(this.employeeform.value);
  
}
 localStorage.setItem("EmpData",JSON.stringify(this.employeeList))
 this.reset()
}
  
onEdit(item:EmployeeModel){
   this.employeeObj=item;
   this.createForm()

}
onUpdate(){
  const record=this.employeeList.find(m=>m.emp_ID==this.employeeform.controls['emp_ID'].value)
  if(record != undefined){
    record.address=this.employeeform.controls['address'].value;
    record.name=this.employeeform.controls['name'].value;
    record.contactno=this.employeeform.controls['contactno'].value;
    
   


  }
 localStorage.setItem("EmpData",JSON.stringify(this.employeeList))
  // this.employeeObj=new EmployeeModel();
  // this.createForm();
  this.reset()
}

onDelete(id:number){
  const isDelete=confirm("Are you sure want to Delete");
  if(isDelete){
    const index=this.employeeList.findIndex(m=>m.emp_ID==id);

    this.employeeList.splice(index,1);
    localStorage.setItem("EmpData",JSON.stringify(this.employeeList));
  }


}

}
