import Job from '../models/Job.js';

export const getAllJobs = async (req, res) => {
  try {
    const { search = '', education = '', department = '' } = req.query;

    let query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { examName: { $regex: search, $options: 'i' } },
        { department: { $regex: search, $options: 'i' } }
      ];
    }

    if (education) query.education = education;
    if (department) query.department = department;

    const jobs = await Job.find(query).sort({ createdAt: -1 });

    const groupedJobs = jobs.reduce((acc, job) => {
      const edu = job.education || 'Other';
      if (!acc[edu]) acc[edu] = [];
      acc[edu].push(job);
      return acc;
    }, {});

    res.render('jobs', {
      groupedJobs,
      search,          // ✅ ALWAYS SENT
      education,
      department,
      educationOptions: [
        "Below 10th",
        "10th Pass",
        "12th Pass",
        "Graduate",
        "Post Graduate",
        "Diploma/ITI",
        "Professional Degree",
        "Other"
      ],
      departmentOptions: await Job.distinct('department')
    });

  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};


export const renderAdminPage = (req, res) => {
  res.render('admin');
};

export const createJob = async (req, res) => {
  try {
    const job = new Job(req.body);
    await job.save();
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error creating job');
  }
};

export const getJobDetails = async (req, res) => {
  try {
    const jobId = req.params.id;
    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).send('Job not found');
    }

    res.render('job-details', { job });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};