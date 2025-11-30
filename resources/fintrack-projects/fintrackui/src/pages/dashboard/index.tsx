import { useState } from "react";
import {
  Card,
  Row,
  Col,
  Typography,
  Select,
  Table,
  Tag,
  Space,
  theme,
  Spin,
  Tooltip,
} from "antd";
import { Column } from "@ant-design/plots";
import CountUp from "react-countup";

import {
  PeriodOption,
  CurrencyOption,
  WeeklyFinancePoint,
  DashboardResponse,
  TransactionItem,
} from "./types";
import { useApiUrl, useCustom } from "@refinedev/core";
import { List } from "@refinedev/antd";
import {
  ArrowDownOutlined,
  ArrowUpOutlined,
  InfoCircleOutlined,
} from "@ant-design/icons";

const { Title, Text } = Typography;

// -----------------------
// Data sources
// -----------------------

// const periodOptions: PeriodOption[] = [
//   { label: "Mês atual", value: "current" },
//   { label: "Últimos 3 meses", value: "3m" },
//   { label: "Últimos 6 meses", value: "6m" },
// ];

// const currencyOptions: CurrencyOption[] = [
//   { label: "R$", value: "BRL" },
//   { label: "U$D", value: "USD" },
// ];

// -----------------------
// Helpers
// -----------------------

// function getCurrencyLabel(value: string, fallback = "") {
//   return currencyOptions.find((o) => o.value === value)?.label ?? fallback;
// }

// -----------------------
// Component
// -----------------------

export default function FinanceDashboard() {
  const { token } = theme.useToken();

  const apiUrl = useApiUrl();

  const {
    query: { data: dashResponse, isLoading },
  } = useCustom<DashboardResponse>({
    method: "get",
    url: `${apiUrl}/dashboard`, // TODO: change to the correct url
  });

  const transactions = dashResponse?.data?.recentTransactions;
  const wallets = dashResponse?.data?.wallets;
  const weeklyData = dashResponse?.data?.weeklyData;
  const consolidatedBalance = dashResponse?.data?.consolidatedBalance;
  const totalIncome = dashResponse?.data?.totalIncome;
  const totalExpenses = dashResponse?.data?.totalExpenses;
  const incomeExpenseDeviation = dashResponse?.data?.incomeExpenseDeviation;

  return (
    <List title="Dashboard">
      <Spin spinning={isLoading}>
        <Space direction="vertical" size="middle" style={{ display: "flex" }}>
          {/* Header */}
          <Row gutter={[16, 16]} justify="space-between" align="middle">
            <Col>
              {/* <Select
                defaultValue="current"
                options={periodOptions}
                style={{ width: 160, marginRight: 12 }}
              /> */}
              {/* <Select
                defaultValue="BRL"
                options={currencyOptions}
                style={{ width: 160, marginRight: 12 }}
                onChange={(val) => setCurrency(getCurrencyLabel(val))}
              /> */}
            </Col>
          </Row>

          {/* KPI Cards */}
          <Row gutter={[16, 16]}>
            {/* Consolidated Balance */}
            {consolidatedBalance && (
              <Col xs={24} sm={12} md={12} lg={6}>
                <Card
                  style={{ height: "100%" }}
                  title="Consolidated Balance"
                  extra={
                    <Tooltip title="The consolidated balance is the total balance of all wallets. It is calculated by summing the balance of all wallets and subtracting the balance of all expenses.">
                      <InfoCircleOutlined style={{ color: token.colorText }} />
                    </Tooltip>
                  }
                >
                  <Title level={2}>
                    <CountUp
                      end={consolidatedBalance.value}
                      decimals={2}
                      decimal=","
                      separator="."
                      prefix="R$ "
                    />
                  </Title>
                  {consolidatedBalance.balanceChange > 0 && (
                    <ArrowUpOutlined style={{ color: "green" }} />
                  )}
                  {consolidatedBalance.balanceChange < 0 && (
                    <ArrowDownOutlined style={{ color: "red" }} />
                  )}
                  <Text type="secondary">
                    {consolidatedBalance.balanceChange >= 0
                      ? ` +${consolidatedBalance.balanceChange.toFixed(
                          1
                        )}% vs previous month`
                      : ` ${consolidatedBalance.balanceChange.toFixed(
                          1
                        )}% vs previous month`}
                  </Text>
                </Card>
              </Col>
            )}

            {/* Total Income */}
            {totalIncome && (
              <Col xs={24} sm={12} md={12} lg={6}>
                <Card
                  style={{ height: "100%" }}
                  title="Total Income"
                  extra={
                    <Tooltip title="The total income is the sum of all incomes. It is calculated by summing the balance of all wallets.">
                      <InfoCircleOutlined style={{ color: token.colorText }} />
                    </Tooltip>
                  }
                >
                  <Title level={2} style={{ marginBottom: 8 }}>
                    <CountUp
                      end={totalIncome.value}
                      decimals={2}
                      decimal=","
                      separator="."
                      prefix="R$ "
                    />
                  </Title>
                  {totalIncome.topIncomes && totalIncome.topIncomes.length > 0 && (
                    <div style={{ overflowX: "auto", overflowY: "auto", maxHeight: "60px" }}>
                      <Space wrap>
                        {totalIncome.topIncomes.map((income) => (
                          <Tag color={income.categoryColor} key={income.category}>
                            {income.category} ({income.percentage.toFixed(0)}%)
                          </Tag>
                        ))}
                      </Space>
                    </div>
                  )}
                </Card>
              </Col>
            )}

            {/* Total Expenses */}
            {totalExpenses && (
              <Col xs={24} sm={12} md={12} lg={6}>
                <Card
                  style={{ height: "100%" }}
                  title="Total Expenses"
                  extra={
                    <Tooltip title="The total expenses are the sum of all expenses. It is calculated by summing the balance of all wallets.">
                      <InfoCircleOutlined style={{ color: token.colorText }} />
                    </Tooltip>
                  }
                >
                  <Title level={2}>
                    <CountUp
                      end={totalExpenses.value}
                      decimals={2}
                      decimal=","
                      separator="."
                      prefix="R$ "
                    />
                  </Title>
                  {totalExpenses.expenseChange > 0 && (
                    <ArrowUpOutlined style={{ color: "red" }} />
                  )}
                  {totalExpenses.expenseChange < 0 && (
                    <ArrowDownOutlined style={{ color: "green" }} />
                  )}
                  <Text type="secondary">
                    {totalExpenses.expenseChange >= 0
                      ? ` +${totalExpenses.expenseChange.toFixed(
                          1
                        )}% vs previous month`
                      : ` ${totalExpenses.expenseChange.toFixed(
                          1
                        )}% vs previous month`}
                  </Text>
                </Card>
              </Col>
            )}

            {/* Income Expense Deviation */}
            {incomeExpenseDeviation && (
              <Col xs={24} sm={12} md={12} lg={6}>
                <Card
                  style={{ height: "100%" }}
                  title="Income vs Expenses Deviation"
                  extra={
                    <Tooltip title="The income vs expenses deviation is the difference between the income and the expenses. It is calculated by subtracting the total expenses from the total income.">
                      <InfoCircleOutlined style={{ color: token.colorText }} />
                    </Tooltip>
                  }
                >
                  <Title level={2}>
                    <CountUp
                      end={incomeExpenseDeviation.value}
                      decimals={0}
                      decimal=","
                      separator="."
                      suffix=" %"
                    />
                  </Title>
                  <Text type="secondary">
                    Monthly Balance:
                    {
                      <span
                        style={{
                          color:
                            incomeExpenseDeviation.monthlyBalance > 0
                              ? "green"
                              : "red",
                        }}
                      >
                        {" "}
                        R$ {incomeExpenseDeviation.monthlyBalance.toFixed(2)}
                      </span>
                    }
                  </Text>
                </Card>
              </Col>
            )}
          </Row>

          {/* Chart */}
          <Card
            title="Income vs Expenses by Week"
            extra={
              <Tooltip title="The income vs expenses by week chart is a chart that shows the income and expenses by week. It is calculated by summing the income and expenses by week.">
                <InfoCircleOutlined style={{ color: token.colorText }} />
              </Tooltip>
            }
          >
            <Column
              data={weeklyData ?? []}
              height={300}
              xField="week"
              yField="value"
              seriesField="type"
              colorField="type"
              scale={{
                color: {
                  palette: [token.colorSuccess, token.colorError],
                  domain: ["Receitas", "Despesas"],
                },
              }}
              legend={{
                color: {
                  itemLabelFill: token.colorText,
                  position: "bottom",
                },
              }}
              axis={{
                y: {
                  labelFill: token.colorText,
                  grid: true,
                  gridStroke: token.colorText,
                  gridStrokeOpacity: 0.5,
                },
                x: {
                  labelFill: token.colorText,
                },
              }}
              label={{
                textBaseline: "bottom",
                text: (val: WeeklyFinancePoint) => `R$ ${val.value}`,
                style: {
                  fill: token.colorText,
                  fontSize: 15,
                },
              }}
              viewStyle={{
                viewFill: token.colorBgContainer,
                contentFill: token.colorBgContainer,
              }}
              style={{
                maxWidth: 150,
                radiusTopLeft: 10,
                radiusTopRight: 10,
              }}
            />
          </Card>

          {/* Wallets */}
          <Card
            title="Wallets"
            extra={
              <Tooltip title="The wallets are the wallets that you have. They are used to categorize the transactions.">
                <InfoCircleOutlined style={{ color: token.colorText }} />
              </Tooltip>
            }
          >
            <Row gutter={[16, 16]}>
              {wallets?.map((w, index) => (
                <Col xs={24} sm={12} md={8} lg={8} key={index}>
                  <Card size="small">
                    <Text strong>{w.name}</Text>
                    <Title level={4}>
                      {w.balance.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </Title>
                    <Text type="secondary">{w.type}</Text>
                  </Card>
                </Col>
              ))}
            </Row>
          </Card>

          {/* Transactions */}
          <Card
            title="Recent Transactions"
            extra={
              <Tooltip title="The recent transactions are the transactions that you have. They are used to show the most recent transactions.">
                <InfoCircleOutlined style={{ color: token.colorText }} />
              </Tooltip>
            }
          >
            <Table
              dataSource={transactions}
              columns={[
                { title: "Date", dataIndex: "date" },
                {
                  title: "Category",
                  dataIndex: "category",
                  render: (cat: string, record: TransactionItem) => <Tag color={record.categoryColor}>{cat}</Tag>,
                },
                { title: "Description", dataIndex: "description" },
                {
                  title: "Value",
                  dataIndex: "value",
                  render: (val: number) => (
                    <Tag color={val < 0 ? "red" : "green"}>
                      {val.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </Tag>
                  ),
                },
                { title: "Wallet", dataIndex: "wallet" },
              ]}
              pagination={false}
              rowKey={(r) => r.date + r.description}
            />
          </Card>
        </Space>
      </Spin>
    </List>
  );
}
