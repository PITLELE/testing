import { makeAutoObservable } from 'mobx';



class LeaveStore {

  applications = [];

  constructor() {
    makeAutoObservable(this);
  }

  addApplication(newApplication) {

    let applicationWithDetails = {
      leaveType: newApplication.leaveType,
      startDate: newApplication.startDate,
      endDate: newApplication.endDate,
      id: Date.now(),
      status: 'Pending'
    };

    this.applications.push(applicationWithDetails);
  }

  updateApplicationStatus(applicationId, newStatus) {

    for (let i = 0; i < this.applications.length; i++) {

      let application = this.applications[i];

      if (application.id == applicationId) {
        application.status = newStatus;
      }
    }
  }
}

const leaveStore = new LeaveStore();

export default leaveStore;