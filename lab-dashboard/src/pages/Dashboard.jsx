
import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import dayjs from "dayjs";

import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Stack,
  Avatar,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Chip,
  Paper,
  Divider,
  TableContainer,
} from "@mui/material";

import {
  EventAvailable,
  PeopleAlt,
  Inventory2,
  WarningAmber,
  TrendingUp,
  BusinessCenter,
} from "@mui/icons-material";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
  Legend,
} from "recharts";

const COLORS = {
  dark: "#1B5E20",
  main: "#2E7D32",
  light: "#E8F5E9",
  mint: "#66BB6A",
  warning: "#FB8C00",
  danger: "#E53935",
  blue: "#1565C0",
  bg: "#F7FAF8",
};

export default function Dashboard() {
  const [bookings, setBookings] = useState([]);
  const [clients, setClients] = useState([]);
  const [equipment, setEquipment] = useState([]);

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      const [bookingRes, clientRes, equipmentRes] = await Promise.all([
        axios.get("http://127.0.0.1:8000/labbooking"),
        axios.get("http://127.0.0.1:8000/collaboration"),
        axios.get("http://127.0.0.1:8000/equipment"),
      ]);

      setBookings(bookingRes.data || []);
      setClients(clientRes.data || []);
      setEquipment(equipmentRes.data || []);
    } catch (error) {
      console.log("Dashboard fetch error:", error);
    }
  };

  // ---------------- KPI Calculations ----------------
  const totalBookings = bookings.length;
  const totalClients = clients.length;
  const totalEquipment = equipment.length;

  const lowStockCount = equipment.filter((e) => Number(e.quantity) < 5).length;
  const activeClients = clients.filter((c) => c.status === "Active").length;

  const upcomingBookings = bookings.filter((b) =>
    dayjs(b.booking_date).isAfter(dayjs(), "day")
  ).length;

  // ---------------- Booking Monthly Chart ----------------
  const monthlyBookingData = useMemo(() => {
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
      bookings: months[m],
    }));
  }, [bookings]);

  // ---------------- Client Status Pie ----------------
  const clientStatusData = useMemo(() => {
    const active = clients.filter((c) => c.status === "Active").length;
    const completed = clients.filter((c) => c.status === "Completed").length;
    const pending = clients.filter((c) => c.status === "Pending").length;

    return [
      { name: "Active", value: active },
      { name: "Completed", value: completed },
      { name: "Pending", value: pending },
    ].filter((item) => item.value > 0);
  }, [clients]);

  // ---------------- Equipment by Lab Chart ----------------
  const equipmentByLabData = useMemo(() => {
    const map = {};

    equipment.forEach((e) => {
      const lab = e.labName || "Unknown";
      map[lab] = (map[lab] || 0) + Number(e.quantity || 0);
    });

    return Object.keys(map).map((lab) => ({
      lab,
      quantity: map[lab],
    }));
  }, [equipment]);

  // ---------------- Equipment Status Pie ----------------
  const equipmentStatusData = useMemo(() => {
    const available = equipment.filter((e) => Number(e.quantity) >= 5).length;
    const lowStock = equipment.filter((e) => Number(e.quantity) < 5).length;

    return [
      { name: "Available", value: available },
      { name: "Low Stock", value: lowStock },
    ].filter((item) => item.value > 0);
  }, [equipment]);

  const recentBookings = [...bookings].slice(-5).reverse();
  const recentClients = [...clients].slice(-5).reverse();
  const lowStockEquipment = equipment.filter((e) => Number(e.quantity) < 5);

  const kpis = [
    {
      title: "Total Bookings",
      value: totalBookings,
      icon: <EventAvailable />,
      color: COLORS.main,
      subtitle: "All lab bookings",
    },
    {
      title: "Total Clients",
      value: totalClients,
      icon: <PeopleAlt />,
      color: COLORS.blue,
      subtitle: "Registered collaborations",
    },
    {
      title: "Total Equipment",
      value: totalEquipment,
      icon: <Inventory2 />,
      color: COLORS.mint,
      subtitle: "Inventory items",
    },
    {
      title: "Low Stock",
      value: lowStockCount,
      icon: <WarningAmber />,
      color: COLORS.warning,
      subtitle: "Needs attention",
    },
    {
      title: "Active Clients",
      value: activeClients,
      icon: <BusinessCenter />,
      color: COLORS.dark,
      subtitle: "Ongoing projects",
    },
    {
      title: "Upcoming Bookings",
      value: upcomingBookings,
      icon: <TrendingUp />,
      color: COLORS.danger,
      subtitle: "Future sessions",
    },
  ];

  const ChartCard = ({ title, children }) => (
    <Card
      sx={{
        borderRadius: 4,
        height: 390,
        boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
      }}
    >
      <CardContent sx={{ p: 2.5, height: "100%" }}>
        <Typography fontWeight="bold" fontSize="0.95rem" mb={1.5}>
          {title}
        </Typography>
        <Box sx={{ height: "calc(100% - 34px)" }}>{children}</Box>
      </CardContent>
    </Card>
  );

  const ListCard = ({ title, children }) => (
    <Card
      sx={{
        borderRadius: 4,
        height: 430,
        boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
      }}
    >
      <CardContent sx={{ p: 3, height: "100%" }}>
        <Typography fontWeight="bold" fontSize="1rem" mb={2}>
          {title}
        </Typography>
        <Divider sx={{ mb: 2 }} />
        <Box
          sx={{
            height: "calc(100% - 50px)",
            overflowY: "auto",
            pr: 1,
          }}
        >
          {children}
        </Box>
      </CardContent>
    </Card>
  );

  return (
    <Box sx={{ minHeight: "100vh", background: COLORS.bg, p: { xs: 2, md: 3 } }}>
      {/* Header */}
      <Box
        sx={{
          p: { xs: 3, md: 4 },
          mb: 4,
          borderRadius: 4,
          background: `linear-gradient(135deg, ${COLORS.dark}, ${COLORS.main})`,
          color: "#fff",
          boxShadow: "0 10px 25px rgba(46,125,50,0.25)",
        }}
      >
        <Typography variant="h4" fontWeight="bold">
          Smart Lab Management Dashboard
        </Typography>
        <Typography sx={{ opacity: 0.9, mt: 1 }}>
          Overview of lab bookings, client collaborations, and equipment inventory
        </Typography>
      </Box>

      {/* KPI Cards */}
      <Grid container spacing={3} mb={4}>
        {kpis.map((item, index) => (
          <Grid item xs={12} sm={6} md={4} lg={2} key={index}>
            <Card
              sx={{
                borderRadius: 4,
                height: 150,
                display: "flex",
                alignItems: "center",
                boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
                },
              }}
            >
              <CardContent sx={{ width: "100%" }}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar
                    sx={{
                      bgcolor: item.color + "18",
                      color: item.color,
                      width: 52,
                      height: 52,
                    }}
                  >
                    {item.icon}
                  </Avatar>
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      {item.title}
                    </Typography>
                    <Typography
                      variant="h5"
                      fontWeight="bold"
                      sx={{ color: item.color }}
                    >
                      {item.value}
                    </Typography>
                  </Box>
                </Stack>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  mt={2}
                  display="block"
                >
                  {item.subtitle}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* 4 Charts in One Row */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} lg={3}>
          <ChartCard title="Monthly Lab Bookings">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={monthlyBookingData}
                margin={{ top: 5, right: 10, left: -15, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 10 }} />
                <Tooltip />
                <Bar
                  dataKey="bookings"
                  fill={COLORS.main}
                  radius={[6, 6, 0, 0]}
                  barSize={16}
                />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>

        <Grid item xs={12} sm={6} lg={3}>
          <ChartCard title="Client Status Distribution">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={clientStatusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="42%"
                  innerRadius={45}
                  outerRadius={75}
                  paddingAngle={3}
                  label
                >
                  {clientStatusData.map((entry, index) => {
                    const pieColors = [COLORS.blue, COLORS.mint, COLORS.warning];
                    return <Cell key={index} fill={pieColors[index % pieColors.length]} />;
                  })}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={45} wrapperStyle={{ fontSize: "11px" }} />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>

        <Grid item xs={12} sm={6} lg={3}>
          <ChartCard title="Equipment Quantity by Lab">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={equipmentByLabData}
                margin={{ top: 5, right: 10, left: -15, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="lab" tick={{ fontSize: 10 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 10 }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="quantity"
                  stroke={COLORS.main}
                  strokeWidth={3}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>

        <Grid item xs={12} sm={6} lg={3}>
          <ChartCard title="Equipment Stock Status">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={equipmentStatusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="42%"
                  innerRadius={45}
                  outerRadius={75}
                  paddingAngle={3}
                  label
                >
                  {equipmentStatusData.map((entry, index) => {
                    const pieColors = [COLORS.main, COLORS.warning];
                    return <Cell key={index} fill={pieColors[index % pieColors.length]} />;
                  })}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={45} wrapperStyle={{ fontSize: "11px" }} />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>
      </Grid>

      {/* 3 Cards in One Row */}
      <Grid container spacing={3} mb={4}>
        {/* Recent Bookings */}
        <Grid item xs={12} md={6} lg={4}>
          <ListCard title="Recent Bookings">
            {recentBookings.length === 0 ? (
              <Typography color="text.secondary">No bookings found</Typography>
            ) : (
              <Stack spacing={2}>
                {recentBookings.map((b, i) => (
                  <Paper
                    key={i}
                    sx={{
                      p: 2,
                      borderRadius: 3,
                      bgcolor: COLORS.light,
                      borderLeft: `5px solid ${COLORS.main}`,
                    }}
                  >
                    <Typography fontWeight="bold">{b.name || "User"}</Typography>
                    <Typography variant="body2">{b.labtype || "Lab"}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {b.booking_date || "-"} • {b.timeslot || "-"}
                    </Typography>
                  </Paper>
                ))}
              </Stack>
            )}
          </ListCard>
        </Grid>

        {/* Recent Clients */}
        <Grid item xs={12} md={6} lg={4}>
          <ListCard title="Recent Clients">
            {recentClients.length === 0 ? (
              <Typography color="text.secondary">No clients found</Typography>
            ) : (
              <Stack spacing={2}>
                {recentClients.map((c, i) => (
                  <Paper
                    key={i}
                    sx={{
                      p: 2,
                      borderRadius: 3,
                      bgcolor: "#F5FAFF",
                      borderLeft: `5px solid ${COLORS.blue}`,
                    }}
                  >
                    <Typography fontWeight="bold">{c.company || "Company"}</Typography>
                    <Typography variant="body2">{c.project || "Project"}</Typography>
                    <Chip
                      label={c.status || "Unknown"}
                      size="small"
                      color={
                        c.status === "Active"
                          ? "success"
                          : c.status === "Pending"
                          ? "warning"
                          : "default"
                      }
                      sx={{ mt: 1 }}
                    />
                  </Paper>
                ))}
              </Stack>
            )}
          </ListCard>
        </Grid>

        {/* Low Stock Equipment */}
        <Grid item xs={12} md={12} lg={4}>
          <ListCard title="Low Stock Equipment">
            {lowStockEquipment.length === 0 ? (
              <Typography color="text.secondary">No low stock items</Typography>
            ) : (
              <Stack spacing={2}>
                {lowStockEquipment.map((e, i) => (
                  <Paper
                    key={i}
                    sx={{
                      p: 2,
                      borderRadius: 3,
                      bgcolor: "#FFF8E1",
                      borderLeft: `5px solid ${COLORS.warning}`,
                    }}
                  >
                    <Typography fontWeight="bold">
                      {e.equipmentName || "Equipment"}
                    </Typography>
                    <Typography variant="body2">{e.labName || "Lab"}</Typography>
                    <Chip
                      label={`Qty: ${e.quantity ?? 0}`}
                      size="small"
                      color="warning"
                      sx={{ mt: 1 }}
                    />
                  </Paper>
                ))}
              </Stack>
            )}
          </ListCard>
        </Grid>
      </Grid>

      {/* Full Summary Table */}
      <Box>
        <Card
          sx={{
            borderRadius: 4,
            boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight="bold" mb={2}>
              Equipment Overview Table
            </Typography>

            <TableContainer sx={{ overflowX: "auto" }}>
              <Table>
                <TableHead sx={{ background: COLORS.main }}>
                  <TableRow>
                    <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                      Equipment
                    </TableCell>
                    <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                      Lab
                    </TableCell>
                    <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                      Category
                    </TableCell>
                    <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                      Quantity
                    </TableCell>
                    <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                      Status
                    </TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {equipment.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} align="center">
                        No equipment data found
                      </TableCell>
                    </TableRow>
                  ) : (
                    equipment.map((e, i) => (
                      <TableRow key={i} hover>
                        <TableCell>{e.equipmentName || "-"}</TableCell>
                        <TableCell>{e.labName || "-"}</TableCell>
                        <TableCell>{e.category || "-"}</TableCell>
                        <TableCell>{e.quantity ?? "-"}</TableCell>
                        <TableCell>
                          <Chip
                            label={Number(e.quantity) < 5 ? "Low Stock" : "Available"}
                            color={Number(e.quantity) < 5 ? "warning" : "success"}
                            size="small"
                          />
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}