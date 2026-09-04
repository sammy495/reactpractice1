import Card from './components/card.jsx';

const App = () => {
  const jobs = [
    {
      id: 1,
      company: "Google",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIqBCl92-9ug8ad3PHtsqtNUKg7qhSw-zZBAyfDhu2rQ&s=10",
      posted: "5 days ago",
      jobType: "Full Time",
      level: "Junior Level",
      pay: "$35/hour",
      location: "Mumbai, India",
    },
    {
      id: 2,
      company: "Microsoft",
      logo: "https://yt3.googleusercontent.com/ytc/AIdro_kXVj3MGEZAiw5LFOtWMYpl9EHk45elb6SpEWfIigi3_3M=s900-c-k-c0x00ffffff-no-rj",
      posted: "1 week ago",
      jobType: "Part Time",
      level: "Senior Level",
      pay: "$48/hour",
      location: "Mumbai, India",
    },
    {
      id: 3,
      company: "Amazon",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWv9aSUumg91vA_velzN9HIlOfcb1T_mrWssdPvB90zQ&s=10",
      posted: "2 weeks ago",
      jobType: "Full Time",
      level: "Junior Level",
      pay: "$32/hour",
      location: "Mumbai, India",
    },
    {
      id: 4,
      company: "Apple",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQM2tL_LqE0tXh0tBYRxY0_FnYVAJXw_0ArGg3BGHAByw&s=10",
      posted: "3 weeks ago",
      jobType: "Full Time",
      level: "Senior Level",
      pay: "$52/hour",
      location: "Mumbai, India",
    },
    {
      id: 5,
      company: "Meta",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVqHEvWv-5N4c71IXMSDxMHF1dSrqA7WNbtzeK1KC4ug&s=10",
      posted: "4 weeks ago",
      jobType: "Full Time",
      level: "Junior Level",
      pay: "$38/hour",
      location: "Mumbai, India",
    },
    {
      id: 6,
      company: "Netflix",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoMznz1zJ3fNTFggg26u-HrG1L7P1uQHJ4uqv7cishUA&s=10",
      posted: "5 weeks ago",
      jobType: "Part Time",
      level: "Senior Level",
      pay: "$55/hour",
      location: "Mumbai, India",
    },
    {
      id: 7,
      company: "NVIDIA",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1yklrt0pnQwBy1uoTESGu-LBVe0UMta49IpBIzgJC8Q&s=10",
      posted: "6 weeks ago",
      jobType: "Part Time",
      level: "Senior Level",
      pay: "$50/hour",
      location: "Mumbai, India",
    },
    {
      id: 8,
      company: "Adobe",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWEWX4t6pE124NtGYyCtemCnn5OP3CczJ8o70E_tg7dQ&s=10",
      posted: "7 weeks ago",
      jobType: "Full Time",
      level: "Junior Level",
      pay: "$34/hour",
      location: "Mumbai, India",
    },

  ];
  return (
    <div className='parent'>
      {
        jobs.map(function (ele, idx) {
          return <div key={idx}>
            {/* The wrapper already has the list key; a bare key prop is invalid JSX. */}
            <Card logo={ele.logo} company={ele.company} post={ele.posted} pay={ele.pay} jobType={ele.jobType} />
          </div>
        })
      }
    </div >
  )
}

export default App