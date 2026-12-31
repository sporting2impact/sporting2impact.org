import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TeamService {

  founders = [
    { name: "Siva Chagarlamudi", image: "assets/team/founder.png", role: "President & Treasurer" },
    { name: "Sridhar", image: "assets/team/founder.png", role: "Vice President" },
    { name: "Vamsi", image: "assets/team/founder.png", role: "Secretary" },
  ];

  instructors = [
    { name: "Elizabeth Higgins (Lizzy)", image: "assets/team/instructors/lizzy.jpg", role: "Professor and Coordinator of Dance at Howard Community College", social_media: { instagram: "" } },
    { name: "Carlen Bowie", image: "assets/team/instructors/carlen.png", role: "Certified Pilates Instructor", social_media: { instagram: "" } },
    { name: "Pon Thirunathan (Ramya)", image: "assets/team/instructors/ramya.png", role: "Certified Yoga Instructor", social_media: { instagram: "" } },
    { name: "Githanjali Stalin", image: "assets/team/instructors/githanjali.png", role: "Certified Zumba Instructor", social_media: { instagram: "https://www.instagram.com/groovithaa?igsh=YW84bHJvOXg5eXQw&utm_source=qr/" } },
    { name: "Sruthi Thippireddy", image: "assets/team/instructors/sruthi.png", role: "Certified BollyX Instructor", social_media: { instagram: "" } },
    { name: "Cindy Cheung", image: "assets/team/instructors/cindy.jpg", role: "Certified Zumba Instructor", social_media: { instagram: "" } },
    { name: "Maria Stewart", image: "assets/team/instructors/maria.jpg", role: "Certified Zumba Instructor", social_media: { instagram: "" } },
    
  ];

  boardOfDirectors = [
    {
      name: "Akshat",
      school: "OSU, Max M. Fisher College of Business",
      grade: "Freshman",
      duration: "2025-Current",
      image: "assets/team/member.png",
      role: "Fundraising & Development"
    },  
    {
      name: "Tanya",
      school: "UMD",
      grade: "Freshman",
      duration: "2025-Current",
      image: "assets/team/tanya.png",
      role: "Research & Analysis"

    },
    {
      name: "Suchay",
      school: "Mt. Hebron High School",
      grade: "Sophomore",
      duration: "2025-Current",
      image: "assets/team/member.png",
      role: "Outreach Coordinator"
    },
    {
      name: "Mouniksai Kodali",
      school: "Marriotts Ridge High School",
      grade: "Senior",
      duration: "2025-Current",
      image: "assets/team/member.png",
      role: "Youth Programs Coordinator"
    },
    {
      name: "Kaushik Malladi",
      school: "Marriotts Ridge High School",
      grade: "Junior",
      duration: "2025-Current",
      image: "assets/team/member.png",
      role: "Event Coordinator"
    },
    {
      name: "Dhruvi Settipalle",
      school: "Mt. Hebron High School",
      grade: "Sophomore",
      duration: "2026-Current",
      image: "assets/team/member.png",
      role: "Social Media Coordinator"
    },
    {
      name: "Hansini Antham",
      school: "Mt. Hebron High School",
      grade: "Freshman",
      duration: "2026-Current",
      image: "assets/team/member.png",
      role: "Asst. Social Media Coordinator"
    },
  ];

  getFounders() {
    return this.founders;
  }

  getBoardOfDirectors() {
    return this.boardOfDirectors;
  }

  getInstructors() {
    return this.instructors;
  }
}
