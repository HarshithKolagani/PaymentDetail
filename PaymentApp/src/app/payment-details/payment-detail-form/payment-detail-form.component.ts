import { Component } from '@angular/core';
import { PaymentDetailService } from '../../shared/payment-detail.service';
import { NgForm } from '@angular/forms';
import { PaymentDetail } from '../../shared/payment-detail.model';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-payment-detail-form',
  standalone: false,
  templateUrl: './payment-detail-form.component.html',
  styles: ``
})
export class PaymentDetailFormComponent {
  
    constructor(public service: PaymentDetailService, private toastr:ToastrService) { }
    onSubmit(form:NgForm){
      this.service.formSubmitted = true; // Set formSubmitted to true when the form is submitted
      if(form.valid){
        if(this.service.formData.paymentdetailId ==0){
          this.insertRecord(form);
        }
        else{
          this.updateRecord(form);
        }
    }
  }

  insertRecord(form: NgForm){
    this.service.postPaymentDetail().subscribe({
          next:res=>{
            this.service.list = res as PaymentDetail[];
            this.service.resetForm(form); 
            this.toastr.success('Inserted successfully','Payment Detail Register')     
        },
        error: err => { console.log(err); }
      })
  }
  updateRecord(form: NgForm){
    this.service.putPaymentDetail().subscribe({
          next:res=>{
            this.service.refreshList();
            this.service.resetForm(form); 
            this.toastr.info('Updated successfully','Payment Detail Register')     
        },
        error: err => { console.log(err); }
      })
  }

  refreshList(){
    this.service.postPaymentDetail().subscribe({
      next: res => {
        this.service.list = res as PaymentDetail[];
      },
      error: err => { console.log(err); }
    })
  }
}
