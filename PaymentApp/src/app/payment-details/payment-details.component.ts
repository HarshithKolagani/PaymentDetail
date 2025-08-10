import { Component, OnInit } from '@angular/core';
import { PaymentDetailService } from '../shared/payment-detail.service';
import { PaymentDetail } from '../shared/payment-detail.model';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-payment-details',
  standalone: false,
  templateUrl: './payment-details.component.html',
  styles: ``
})
export class PaymentDetailsComponent {
  constructor(public service: PaymentDetailService, private toastr: ToastrService) { }
  
  // Additional methods and properties can be added here as needed

  ngOnInit(): void {
    this.service.refreshList();
    }

    populateForm(selectedRecord: PaymentDetail){
      this.service.formData= Object.assign({}, selectedRecord);
    }

    OnDelete(id: number) {
      if(confirm('Are you sure to delete this record?')) 
      this.service.deletePaymentDetail(id).subscribe({ 
        next:res=>{
            this.service.list = res as PaymentDetail[];
            this.toastr.error('Deleted successfully','Payment Detail Register')     
        },
        error: err => { console.log(err); }
       })
    }
  }
