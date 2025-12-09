import GovReport from "../models/govreport.js";

//
// CREATE NEW GOVERNMENT REPORT
//
export const createReport = async (req, res, next) => {
  try {
    const reportData = {
      ...req.body,
      nirfMetrics: req.body.nirfMetrics || {},
      infraMetrics: req.body.infraMetrics || {},
      aparSummary: req.body.aparSummary || {},
      aiInsights: req.body.aiInsights || "",
      summary: req.body.summary || "",
    };

    const newReport = await GovReport.create(reportData);

    res.status(201).json({
      success: true,
      message: "Report created successfully",
      data: newReport,
    });

  } catch (error) {
    next(error);
  }
};


//
// LIST ALL REPORTS – WITH FILTERS
//
export const listReports = async (req, res, next) => {
  try {
    const { instituteId, month, state, type, technical } = req.query;

    const filter = {};

    // filter by institute
    if (instituteId) filter.instituteId = instituteId;

    // filter by month (YYYY-MM)
    if (month) filter.month = month;

    // filter by state (goes inside Institute → populate + match)
    // Actual filter is done after populate
    let instituteMatch = {};
    if (state) instituteMatch.state = state;
    if (type) instituteMatch.type = type; // govt/private
    if (technical) instituteMatch.technical = technical; // yes/no

    const reports = await GovReport.find(filter)
      .populate({
        path: "instituteId",
        match: instituteMatch,  // apply govt-level filtering
      })
      .sort({ createdAt: -1 });

    // Remove reports whose institute didn't match filters
    const filteredReports = reports.filter(r => r.instituteId !== null);

    res.json({
      success: true,
      count: filteredReports.length,
      data: filteredReports,
    });

  } catch (error) {
    next(error);
  }
};
