import React from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  Stack,
  Avatar,
  Button,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
} from "@mui/material";

import {
  EventAvailable,
  AccessTime,
  LaptopMac,
  CheckCircle,
} from "@mui/icons-material";

import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  YAxis,
} from "recharts";
import dayjs from "dayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { StaticDatePicker } from "@mui/x-date-pickers/StaticDatePicker";
import { PickersDay } from "@mui/x-date-pickers/PickersDay";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
} from "@mui/material";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
const COLORS = {
  dark: "#1B5E20",
  main: "#2E7D32",
  light: "#E8F5E9",
  mint: "#66BB6A",
  warning: "#FB8C00",
  danger: "#E53935",
};


const blockedDates = [
  // January 2026
  "2026-01-15",
  "2026-01-16",
  "2026-01-17",

  // February 2026
  "2026-02-14",
  "2026-02-21",

  // March 2026
  "2026-03-08",
  "2026-03-19",

  // April 2026
  "2026-04-01",
  "2026-04-15",

  // May 2026
  "2026-05-06",
  "2026-05-20",
];

function getGovtHolidays(year) {
  return [
    `${year}-01-26`, // Republic Day
    `${year}-05-01`, // Labour Day
    `${year}-08-15`, // Independence Day
    `${year}-10-02`, // Gandhi Jayanti
    `${year}-12-25`, // Christmas
  ];
}

function CustomDay(props) {
  const { day, outsideCurrentMonth, sessionDates, ...other } = props;

  const dateStr = day.format("YYYY-MM-DD");

  const year = day.year();

  const govtHolidays = getGovtHolidays(year);

  const hasSession = sessionDates.includes(dateStr);

  const isBlocked = blockedDates.includes(dateStr);

  const isGovHoliday = govtHolidays.includes(dateStr);

  const isSunday = day.day() === 0;

  const isLeave = isBlocked || isGovHoliday || isSunday;

  return (
    <PickersDay
      {...other}
      day={day}
      outsideCurrentMonth={outsideCurrentMonth}
      disableRipple
      sx={{
        borderRadius: "50%",

        ...(hasSession && {
          backgroundColor: COLORS.main,
          color: "#fff",
          fontWeight: "bold",
        }),

        ...(isLeave && {
          backgroundColor: COLORS.danger,
          color: "#fff",
        }),

        "&:hover": {
          backgroundColor: hasSession
            ? COLORS.main
            : isLeave
              ? COLORS.danger
              : "#eee",
        },
      }}
    />
  );
}
const weeklyAvailability = [
  {
    day: "Monday",
    time: "10:00 AM – 4:00 PM",
    mode: "Online",
    status: "Available",
  },
  {
    day: "Tuesday",
    time: "2:00 PM – 6:00 PM",
    mode: "Online",
    status: "Limited",
  },
  {
    day: "Wednesday",
    time: "10:00 AM – 4:00 PM",
    mode: "Online",
    status: "Available",
  },
  {
    day: "Thursday",
    time: "11:00 AM – 3:00 PM",
    mode: "Online",
    status: "Available",
  },
  {
    day: "Friday",
    time: "10:00 AM – 1:00 PM",
    mode: "Online",
    status: "Available",
  },
  {
    day: "Saturday",
    time: "2:00 PM – 6:00 PM",
    mode: "Online",
    status: "Limited",
  },
];

function isDateBlockedOrLeave(date) {
  if (!date) return false;

  const selected = dayjs(date);
  const dateStr = selected.format("YYYY-MM-DD");

  const govtHolidays = getGovtHolidays(selected.year());
  const isBlocked = blockedDates.includes(dateStr);
  const isGovHoliday = govtHolidays.includes(dateStr);
  const isSunday = selected.day() === 0;

  return isBlocked || isGovHoliday || isSunday;
}

export default function ExpertAvailability() {
  const [successOpen, setSuccessOpen] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const timeSlots = [
  "9:00 AM - 12:00 PM",
  "1:00 PM - 4:00 PM",
];

  const handleSubmitBooking = async () => {
     if (isDateBlockedOrLeave(formData.bookingDate)) {
    alert("This date is leave / blocked date. Please select another date.");
    return;
  }

  // Optional: same date + same timeslot already booked check
  const alreadyBooked = bookings.some(
    (b) =>
      dayjs(b.booking_date).format("YYYY-MM-DD") === formData.bookingDate &&
      b.timeslot === formData.timeSlot
  );

  if (alreadyBooked) {
    alert("This time slot is already booked for the selected date.");
    return;
  }

    const payload = {
      name: formData.name,
      email: formData.email,
      phone_number: formData.phone,
      organization_name: formData.organization,
      usertype: formData.userType,
      labtype: formData.labType,
      booking_date: formData.bookingDate,
      timeslot: formData.timeSlot,
      duration: formData.duration,
      purpose: formData.purpose,
      numberofparticipants: Number(formData.participants),
      equipmentrequired: [formData.equipment],
      additionalnotes: formData.notes,
    };

    try {
      const res = await fetch("http://127.0.0.1:8000/labbooking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      console.log(data);

      setBookings([...bookings, data]);

      if (formData.bookingDate) {
        setSessionDates([...sessionDates, formData.bookingDate]);
      }

      setSuccessOpen(true);
      setOpen(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        organization: "",
        userType: "",
        labType: "",
        bookingDate: "",
        timeSlot: "",
        duration: "",
        purpose: "",
        participants: "",
        equipment: "",
        notes: "",
      });
    } catch (error) {
      console.error("Booking error:", error);
    }
  };
  const handleDelete = async () => {
    if (!selectedBooking?._id) return;

    try {
      await fetch(`http://127.0.0.1:8000/labbooking/${selectedBooking._id}`, {
        method: "DELETE",
      });

      setBookings(bookings.filter((b) => b._id !== selectedBooking._id));

      setViewOpen(false);
    } catch (error) {
      console.error("Delete error:", error);
    }
  };
  const handleEdit = async () => {

  if (!selectedBooking?._id) return;

  const updateData = {
    ...selectedBooking,
    booking_date: dayjs(selectedBooking.booking_date).format("YYYY-MM-DD")
  };

  try {

    const res = await fetch(`http://127.0.0.1:8000/labbooking/${selectedBooking._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updateData),
    });

    const data = await res.json();
    console.log(data);

    setBookings(
      bookings.map((b) =>
        b._id === selectedBooking._id ? updateData : b
      )
    );

    setViewOpen(false);

  } catch (error) {
    console.error("Edit error:", error);
  }
};
  const [sessionDates, setSessionDates] = React.useState([]);
  const upcomingSessionsCount = React.useMemo(() => {
  const today = dayjs().format("YYYY-MM-DD");
  return sessionDates.filter((date) => dayjs(date).isAfter(today)).length;
}, [sessionDates]);

const availabilityKpisDynamic = [
  { label: "Available Days / Week", value: "6Days", icon: <EventAvailable /> },
  { label: "Hours / Day", value: "4 – 6 hrs", icon: <AccessTime /> },
  { label: "Sessions / Week", value: 8, icon: <CheckCircle /> },
  { label: "Preferred Mode", value: "Online", icon: <LaptopMac /> },
  { label: "Upcoming Sessions", value: upcomingSessionsCount, icon: <EventAvailable /> },
];

  const [bookingDate, setBookingDate] = React.useState("");

  const [bookings, setBookings] = React.useState([]);
  const weeklySessionData = React.useMemo(() => {

  const days = {
    Sun: 0,
    Mon: 0,
    Tue: 0,
    Wed: 0,
    Thu: 0,
    Fri: 0,
    Sat: 0,
  };

  bookings.forEach((b) => {
    const day = dayjs(b.booking_date).format("ddd");

    if (days[day] !== undefined) {
      days[day]++;
    }
  });

  return Object.keys(days).map((d) => ({
    day: d,
    sessions: days[d],
  }));

}, [bookings]);

const availabilityStatusDataDynamic = React.useMemo(() => {

  const totalSlots = 10;

  const booked = bookings.length;

  const available = Math.max(totalSlots - booked, 0);

  const limited = booked > 5 ? 2 : 1;

  const unavailable = booked > 8 ? 1 : 0;

  return [
    { name: "Available", value: available },
    { name: "Limited", value: limited },
    { name: "Unavailable", value: unavailable },
  ];

}, [bookings]);

  const monthlySessionData = React.useMemo(() => {

  const months = {
    Jan: 0,
    Feb: 0,
    Mar: 0,
    Apr: 0,
    May: 0,
    Jun: 0,
    Jul: 0,
    Aug: 0,
    Sep: 0,
    Oct: 0,
    Nov: 0,
    Dec: 0,
  };

  bookings.forEach((b) => {
    const month = dayjs(b.booking_date).format("MMM");

    if (months[month] !== undefined) {
      months[month]++;
    }
  });

  return Object.keys(months).map((m) => ({
    month: m,
    sessions: months[m],
  }));

}, [bookings]);



  const [viewOpen, setViewOpen] = React.useState(false);
  const [selectedBooking, setSelectedBooking] = React.useState(null);
  const [editMode, setEditMode] = React.useState(false);
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    userType: "",
    labType: "",
    bookingDate: "",
    timeSlot: "",
    duration: "",
    purpose: "",
    participants: "",
    equipment: "",
    notes: "",
  });
 
  React.useEffect(() => {
  fetch("http://127.0.0.1:8000/labbooking")
    .then((res) => res.json())
    .then((data) => {
      setBookings(data);

      const dates = data.map((b) => b.booking_date);
      setSessionDates(dates);
    });
}, []);

  return (
    <Box sx={{ minHeight: "100vh", background: COLORS.light, p: 2 }}>
      {/* Header Section with Book Now Button */}
      <Box
        sx={{
          p: 4,
          mb: 4,
          borderRadius: 4,
          background: `linear-gradient(135deg, ${COLORS.dark}, ${COLORS.main})`,
          color: "#fff",
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems="center"
          spacing={2}
        >
          <Box>
            <Typography variant="h4" fontWeight="bold">
              Expert Availability
            </Typography>
            <Typography sx={{ opacity: 0.9 }}>
              Manage your mentoring schedule and session slots
            </Typography>
          </Box>

          <Button
            variant="contained"
            size="large"
            sx={{
              bgcolor: "#fff",
              color: COLORS.main,
              fontWeight: "bold",
              px: 4,
              py: 1.5,
              borderRadius: 3,
              textTransform: "none",
              fontSize: "1.1rem",
              boxShadow: "0 4px 14px 0 rgba(0,0,0,0.3)",
              "&:hover": {
                bgcolor: COLORS.light,
                transform: "translateY(-2px)",
                boxShadow: "0 6px 20px 0 rgba(0,0,0,0.4)",
              },
              transition: "all 0.2s ease",
            }}
            onClick={handleOpen}
          >
            Book Now
          </Button>
          <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
            <DialogTitle>Lab Booking Form</DialogTitle>

            <DialogContent>
              <TextField
                fullWidth
                label="Name"
                margin="normal"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
              <TextField
                fullWidth
                label="Email"
                margin="normal"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />

              <TextField
                fullWidth
                label="Phone Number"
                margin="normal"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
              />

              <TextField
                fullWidth
                label="Organization / College Name"
                margin="normal"
                value={formData.organization}
                onChange={(e) =>
                  setFormData({ ...formData, organization: e.target.value })
                }
              />

              <TextField
                select
                fullWidth
                label="User Type"
                margin="normal"
                value={formData.userType}
                onChange={(e) =>
                  setFormData({ ...formData, userType: e.target.value })
                }
              >
                <MenuItem value="Student">Student</MenuItem>
                <MenuItem value="Company">Company</MenuItem>
                <MenuItem value="Startup">Startup</MenuItem>
                <MenuItem value="Researcher">Researcher</MenuItem>
              </TextField>

              <TextField
                fullWidth
                label="Lab Type"
                margin="normal"
                value={formData.labType}
                onChange={(e) =>
                  setFormData({ ...formData, labType: e.target.value })
                }
              />
              <TextField
  type="date"
  fullWidth
  label="Booking Date"
  InputLabelProps={{ shrink: true }}
  margin="normal"
  value={formData.bookingDate}
  inputProps={{
    min: dayjs().format("YYYY-MM-DD"),
  }}
  onChange={(e) => {
    const selectedDate = e.target.value;

    if (isDateBlockedOrLeave(selectedDate)) {
      alert("This date is leave / blocked date. Please select another date.");
      return;
    }

    setFormData({ ...formData, bookingDate: selectedDate });
  }}
/>
         
             <TextField
  select
  fullWidth
  label="Time Slot"
  margin="normal"
  value={formData.timeSlot}
  onChange={(e) =>
    setFormData({ ...formData, timeSlot: e.target.value })
  }
>
  {timeSlots.map((slot) => (
    <MenuItem key={slot} value={slot}>
      {slot}
    </MenuItem>
  ))}
</TextField>
              <TextField
                fullWidth
                label="Duration"
                margin="normal"
                placeholder="2 Hours"
                value={formData.duration}
                onChange={(e) =>
                  setFormData({ ...formData, duration: e.target.value })
                }
              />

              <TextField
                fullWidth
                label="Purpose of Lab Usage"
                margin="normal"
                multiline
                rows={2}
                value={formData.purpose}
                onChange={(e) =>
                  setFormData({ ...formData, purpose: e.target.value })
                }
              />

              <TextField
                fullWidth
                label="Number of Participants"
                margin="normal"
                type="number"
                value={formData.participants}
                onChange={(e) =>
                  setFormData({ ...formData, participants: e.target.value })
                }
              />

              <TextField
                fullWidth
                label="Equipment Required"
                margin="normal"
                value={formData.equipment}
                onChange={(e) =>
                  setFormData({ ...formData, equipment: e.target.value })
                }
              />

              <TextField
                fullWidth
                label="Additional Notes"
                margin="normal"
                multiline
                rows={2}
                value={formData.notes}
                onChange={(e) =>
                  setFormData({ ...formData, notes: e.target.value })
                }
              />
            </DialogContent>

            <DialogActions>
              <Button onClick={handleClose}>Cancel</Button>
              <Button
                variant="contained"
                color="success"
                onClick={handleSubmitBooking}
              >
                Submit Booking
              </Button>
            </DialogActions>
          </Dialog>
        </Stack>
        <Snackbar
          open={successOpen}
          autoHideDuration={3000}
          onClose={() => setSuccessOpen(false)}
        >
          <Alert severity="success" variant="filled">
            Booking Successful!
          </Alert>
        </Snackbar>
      </Box>

      <Grid container spacing={3} mb={4}>
        {availabilityKpisDynamic.map((k, i) => (
          <Grid item xs={12} sm={6} md={2.4} key={i}>
            <Card
              sx={{
                height: "100%",
                borderRadius: 4,
                background: "rgba(255,255,255,0.9)",
                backdropFilter: "blur(10px)",
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
                },
              }}
            >
              <CardContent>
                <Stack direction="row" spacing={3} alignItems="center">
                  <Avatar sx={{ bgcolor: COLORS.light, color: COLORS.main }}>
                    {k.icon}
                  </Avatar>
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      {k.label}
                    </Typography>
                    <Typography
                      variant="h6"
                      fontWeight="bold"
                      sx={{ color: COLORS.main }}
                    >
                      {k.value}
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Typography variant="h6" fontWeight="bold" mb={2}>
        Weekly Availability
      </Typography>

      <Grid container spacing={3} mb={4}>
        {weeklyAvailability.map((d, i) => (
          <Grid item xs={12} sm={6} md={4} key={i}>
            <Card
              sx={{
                borderRadius: 4,
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
                },
              }}
            >
              <CardContent>
                <Typography variant="h6">{d.day}</Typography>
                <Typography color="text.secondary">{d.time}</Typography>
                <Typography variant="body2" mt={1}>
                  Mode: {d.mode}
                </Typography>

                <Chip
                  label={d.status}
                  size="small"
                  sx={{
                    mt: 2,
                    bgcolor:
                      d.status === "Available"
                        ? COLORS.main
                        : d.status === "Limited"
                          ? COLORS.warning
                          : COLORS.danger,
                    color: "#fff",
                  }}
                />
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Typography variant="h6" fontWeight="bold" mb={2}>
        Availability Calendar
      </Typography>
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 4, width: 420, height: 475 }}>
            <CardContent>
              <Typography fontWeight="bold" mb={2}>
                Monthly Availability View
              </Typography>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <StaticDatePicker
                  defaultValue={dayjs("2026-01-01")}
                  displayStaticWrapperAs="desktop"
                  disableHighlightToday
                  slots={{
                    actionBar: () => null,
                    day: (props) => (
                      <CustomDay {...props} sessionDates={sessionDates} />
                    ),
                  }}
                />
              </LocalizationProvider>
              <Stack spacing={2}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box sx={{ width: 18, height: 18, bgcolor: COLORS.main }} />
                  <Typography>Days with Sessions</Typography>
                </Stack>

                <Stack direction="row" spacing={2} alignItems="center">
                  <Box sx={{ width: 18, height: 18, bgcolor: COLORS.danger }} />
                  <Typography>Blocked / Leave</Typography>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Stack spacing={3}>
            <Card sx={{ borderRadius: 4, width: 450, height: 475 }}>
              <CardContent
                sx={{
                  height: "100%",
                  overflowY: "auto",
                }}
              >
                <Typography fontWeight="bold" mb={2}>
                  Upcoming Session Dates
                </Typography>

                {sessionDates.length === 0 ? (
                  <Typography color="text.secondary">
                    No upcoming sessions yet
                  </Typography>
                ) : (
                  <Stack spacing={1}>
                    {sessionDates.map((date, i) => (
                      <Box
                        key={i}
                        sx={{
                          p: 1.5,
                          borderRadius: 2,
                          bgcolor: COLORS.light,
                          borderLeft: `4px solid ${COLORS.main}`,
                        }}
                      >
                        <Typography fontWeight="bold">
                          {dayjs(date).format("DD MMM YYYY")}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Lab Session
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                )}
              </CardContent>
            </Card>
          </Stack>
        </Grid>
        <Grid item xs={12} md={6}>
          <Stack spacing={3}>
            <Card sx={{ borderRadius: 4, width: 450, height: 475 }}>
              <CardContent
                sx={{
                  height: "100%",
                  overflowY: "auto",
                }}
              >
                <Typography fontWeight="bold" mb={2}>
                  Leave / Blocked Dates
                </Typography>

                {blockedDates.length === 0 ? (
                  <Typography color="text.secondary">No leave dates</Typography>
                ) : (
                  <Stack spacing={1}>
                    {blockedDates.map((date, i) => (
                      <Box
                        key={i}
                        sx={{
                          p: 1.5,
                          borderRadius: 2,
                          bgcolor: "#fdecea",
                          borderLeft: `4px solid ${COLORS.danger}`,
                        }}
                      >
                        <Typography fontWeight="bold">
                          {dayjs(date).format("DD MMM YYYY")}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Expert on Leave
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                )}
              </CardContent>
            </Card>
          </Stack>
        </Grid>
      </Grid>

      <Typography variant="h6" fontWeight="bold" mb={2}>
        Availability Analytics
      </Typography>
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} md={6}>
          <Card
            sx={{
              borderRadius: 4,
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              "&:hover": {
                transform: "translateY(-6px)",
                boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
              },
              width: 450,
              height: 400,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <CardContent>
              <Typography fontWeight="bold" mb={2}>
                Weekly Session Load
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={weeklySessionData}>
                  <XAxis dataKey="day" />
                  <Tooltip />
                  <Bar
                    dataKey="sessions"
                    fill={COLORS.mint}
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card
            sx={{
              borderRadius: 4,
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              "&:hover": {
                transform: "translateY(-6px)",
                boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
              },
              width: 400,
              height: 400,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <CardContent>
              <Typography fontWeight="bold" mb={2}>
                Availability Distribution
              </Typography>

              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={availabilityStatusDataDynamic}
                    dataKey="value"
                    innerRadius={70}
                    outerRadius={110}
                    paddingAngle={5}
                  >
                    <Cell fill={COLORS.main} />
                    <Cell fill={COLORS.warning} />
                    <Cell fill={COLORS.danger} />
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card
            sx={{
              borderRadius: 4,
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              "&:hover": {
                transform: "translateY(-6px)",
                boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
              },
              width: 450,
              height: 400,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <CardContent>
              <Typography fontWeight="bold" mb={2}>
                Monthly Mentoring Sessions
              </Typography>

              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlySessionData}>
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="sessions"
                    stroke={COLORS.main}
                    strokeWidth={3}
                    dot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Typography variant="h6" fontWeight="bold" mb={2}>
        Upcoming Available Slots
      </Typography>
      <TableContainer component={Paper} sx={{ borderRadius: 4 }}>
        <Table>
          <TableHead
            sx={{
              background: COLORS.main,
              "& .MuiTableCell-head": {
                color: "#fff",
                fontWeight: "bold",
              },
            }}
          >
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Lab Type</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Time Slot</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {bookings.map((b, i) => (
              <TableRow key={b._id}>
                <TableCell>{b.name}</TableCell>
                <TableCell>{b.labtype}</TableCell>
                <TableCell>{b.booking_date}</TableCell>
                <TableCell>{b.timeslot}</TableCell>

                <TableCell>
                  <Button
                    variant="contained"
                    size="small"
                    onClick={() => {
                      setSelectedBooking(b);
                      setViewOpen(true);
                    }}
                  >
                    View
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Dialog
        open={viewOpen}
        onClose={() => setViewOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <Box
          sx={{
            background: "linear-gradient(135deg,#2E7D32,#43A047)",
            color: "#fff",
            p: 3,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography variant="h6" fontWeight="bold">
            Booking Detailed Record
          </Typography>

          <Button
            onClick={() => setViewOpen(false)}
            sx={{ color: "#fff", fontWeight: "bold" }}
          >
            X
          </Button>
        </Box>

        <DialogContent sx={{ p: 4 }}>
          {selectedBooking && (
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Typography sx={{ fontSize: 12, color: "#777" }}>
                  NAME
                </Typography>
                <TextField
                  fullWidth
                  value={selectedBooking.name}
                  disabled={!editMode}
                  onChange={(e) =>
                    setSelectedBooking({
                      ...selectedBooking,
                      name: e.target.value,
                    })
                  }
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <Typography sx={{ fontSize: 12, color: "#777" }}>
                  EMAIL
                </Typography>
                <TextField
                  fullWidth
                  value={selectedBooking.email}
                  disabled={!editMode}
                  onChange={(e) =>
                    setSelectedBooking({
                      ...selectedBooking,
                      email: e.target.value,
                    })
                  }
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <Typography sx={{ fontSize: 12, color: "#777" }}>
                  PHONE
                </Typography>
                <TextField
                  fullWidth
                  value={selectedBooking.phone_number}
                  disabled={!editMode}
                  onChange={(e) =>
                    setSelectedBooking({
                      ...selectedBooking,
                      phone_number: e.target.value,
                    })
                  }
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <Typography sx={{ fontSize: 12, color: "#777" }}>
                  ORGANIZATION
                </Typography>
                <TextField
                  fullWidth
                  value={selectedBooking.organization_name}
                  disabled={!editMode}
                  onChange={(e) =>
                    setSelectedBooking({
                      ...selectedBooking,
                      organization_name: e.target.value,
                    })
                  }
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <Typography sx={{ fontSize: 12, color: "#777" }}>
                  USER TYPE
                </Typography>
                <TextField
                  fullWidth
                  value={selectedBooking.usertype}
                  disabled={!editMode}
                  onChange={(e) =>
                    setSelectedBooking({
                      ...selectedBooking,
                      usertype: e.target.value,
                    })
                  }
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <Typography sx={{ fontSize: 12, color: "#777" }}>
                  LAB TYPE
                </Typography>
                <TextField
                  fullWidth
                  value={selectedBooking.labtype}
                  disabled={!editMode}
                  onChange={(e) =>
                    setSelectedBooking({
                      ...selectedBooking,
                      labtype: e.target.value,
                    })
                  }
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <Typography sx={{ fontSize: 12, color: "#777" }}>
                  DATE
                </Typography>
                <TextField
                  type="date"
                  fullWidth
                  value={selectedBooking.booking_date}
                  disabled={!editMode}
                  onChange={(e) =>
                    setSelectedBooking({
                      ...selectedBooking,
                      booking_date: e.target.value,
                    })
                  }
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <Typography sx={{ fontSize: 12, color: "#777" }}>
                  TIME SLOT
                </Typography>
                <TextField
                  fullWidth
                  value={selectedBooking.timeslot}
                  disabled={!editMode}
                  onChange={(e) =>
                    setSelectedBooking({
                      ...selectedBooking,
                      timeslot: e.target.value,
                    })
                  }
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <Typography sx={{ fontSize: 12, color: "#777" }}>
                  DURATION
                </Typography>
                <TextField
                  fullWidth
                  value={selectedBooking.duration}
                  disabled={!editMode}
                  onChange={(e) =>
                    setSelectedBooking({
                      ...selectedBooking,
                      duration: e.target.value,
                    })
                  }
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <Typography sx={{ fontSize: 12, color: "#777" }}>
                  PARTICIPANTS
                </Typography>
                <TextField
                  fullWidth
                  value={selectedBooking.numberofparticipants}
                  disabled={!editMode}
                  onChange={(e) =>
                    setSelectedBooking({
                      ...selectedBooking,
                      numberofparticipants: e.target.value,
                    })
                  }
                />
              </Grid>

              <Grid item xs={12}>
                <Typography sx={{ fontSize: 12, color: "#777" }}>
                  PURPOSE
                </Typography>
                <TextField
                  fullWidth
                  value={selectedBooking.purpose}
                  disabled={!editMode}
                  onChange={(e) =>
                    setSelectedBooking({
                      ...selectedBooking,
                      purpose: e.target.value,
                    })
                  }
                />
              </Grid>

              <Grid item xs={12}>
                <Typography sx={{ fontSize: 12, color: "#777" }}>
                  EQUIPMENT
                </Typography>
                <TextField
                  fullWidth
                  value={selectedBooking.equipmentrequired?.join(",")}
                  disabled={!editMode}
                  onChange={(e) =>
                    setSelectedBooking({
                      ...selectedBooking,
                      equipmentrequired: e.target.value.split(","),
                    })
                  }
                />
              </Grid>

              <Grid item xs={12}>
                <Typography sx={{ fontSize: 12, color: "#777" }}>
                  NOTES
                </Typography>
                <TextField
                  fullWidth
                  value={selectedBooking.additionalnotes}
                  disabled={!editMode}
                  onChange={(e) =>
                    setSelectedBooking({
                      ...selectedBooking,
                      additionalnotes: e.target.value,
                    })
                  }
                />
              </Grid>
            </Grid>
          )}
          <DialogActions sx={{ p: 3, justifyContent: "space-between" }}>
            <Button
              variant="contained"
              color="warning"
              onClick={() => {
                if (!editMode) {
                  setEditMode(true);
                } else {
                  handleEdit();
                  setEditMode(false);
                }
              }}
            >
              {editMode ? "Save" : "Edit"}
            </Button>

            <Button variant="contained" color="error" onClick={handleDelete}>
              Delete
            </Button>
          </DialogActions>
        </DialogContent>
      </Dialog>

      <Box
        sx={{
          mt: 4,
          p: 4,
          borderRadius: 4,
          background: `linear-gradient(135deg, ${COLORS.main}, ${COLORS.mint})`,
          color: "#fff",
          textAlign: "center",
        }}
      >
        <Typography variant="h6" fontWeight="bold">
          Keep Your Availability Updated
        </Typography>
        <Typography sx={{ opacity: 0.9, mb: 2 }}>
          Help startups plan mentoring sessions efficiently
        </Typography>
        <Stack direction="row" spacing={2} justifyContent="center">
          <Button variant="outlined" color="inherit">
            Update Availability
          </Button>
          <Button variant="outlined" color="inherit">
            Block Time
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}