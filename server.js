let express = require('express');
let app = express();

let routine = {
  sunday: [
    {
      subject: "MAT 2141 (3rd Cem. C Sec)",
      teacher: "Anupoma Barman Shetu",
      room: "1012",
      classtime: "10:05 AM - 11:10AM"
    },
    {
      subject: "CSE 2106 (3rd Cem. C Sec)",
      teacher: "Mst. Mazeda Noor Tasnim/D.M Asadujjaman",
      room: "113 MIL",
      classtime: "11:10 AM - 12:15 PM"
    },
    {
      subject: "ECO 2171 (3rd Cem. C Sec)",
      teacher: "ECO New Teacher 2",
      room: "1011",
      classtime: "12:15 PM - 01:50 PM"
    }
  ],
  monday: [
    
    {
      subject: "CSE 2105 (3rd Cem. C Sec)",
      teacher: "D.M Asadujjaman",
      room: "509",
      classtime: "11:10 AM - 12:15 PM"
    },
    {
      subject: "CSE 2103 (3rd Cem. C Sec)",
      teacher: "Sarira Tareque",
      room: "414",
      classtime: "12:15 PM - 01:50 PM"
    },
    {
      subject: "MAT 2141 (3rd Cem. C Sec)",
      teacher: "Anupoma Barman Shetu",
      room: "311",
      classtime: "02:50 PM - END"
    }
  ],
  tuesday: [
    {
      subject: "CSE 2105 (3rd Cem. C Sec)",
      teacher: "D.M Asadujjaman",
      room: "413",
      classtime: "09:00 AM - 10:5 AM"
    },
    {
    subject: "CSE 2101 (3rd Cem. C Sec)",
      teacher: "A.S.M Delwar Hossain",
      room: "812",
      classtime: "10:05 AM - 11:10AM"
    },
    {
    subject: "CSE 2102 (3rd Cem. C Sec)",
      teacher: "A.S.M Delwar Hossain/MOhammad Faisal Al- Naser",
      room: "106 DSAL",
      classtime: "12:15 PM - 01:50 PM"
    },
    {
    subject: "CSE 2102 (3rd Cem. C Sec)",
      teacher: "A.S.M Delwar Hossain/MOhammad Faisal Al-Naser",
      room: "106 DSAL",
      classtime: "01:50 PM - 02:55 PM"
    }
  ],
  wednesday: [
    {
      subject: "CSE 2103 (3rd Cem. C Sec)",
      teacher: "Sarira Tareque",
      room: "512",
      classtime: "09:00 AM - 10:5 AM"
    },
    {
      subject: "CSE 2101 (3rd Cem. C Sec)",
      teacher: "A.S.M Delwar Hossain",
      room: "812",
      classtime: "10:05 AM - 11:10AM"
    },
    {
      subject: "CSE 2102 (3rd Cem. C Sec)",
      teacher: "Sarira Tareque/Israt Jahan Rinky",
      room: "129 SEL",
      classtime: "12:15 PM - 01:50 PM"
    },
    {
      subject: "CSE 2102 (3rd Cem. C Sec)",
      teacher: "Sarira Tareque/Israt Jahan Rinky",
      room: "129 SEL",
      classtime: "01:50 PM - 02:55 PM"
    }
  ],
  thursday: [
    {
      subject: "ECO 2171 (3rd Cem. C Sec)",
      teacher: "ECO New Teacher 2",
      room: "511",
      classtime: "01:50 PM - 02:55 PM"
    }
  ]

};
app.get("/",(req, res) => {
  res.send("Api i running....");
});
app.get("/routine", (req, res) => {
  res.json(routine);
});
app.get("/routine/:day",(req, res) =>{
  const day = req.params.day.toLowerCase();
  if(routine[day]){
    res.json(routine[day]);
  }
  else{
    res.status(404).json({ message: "do not found"});
  }
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});