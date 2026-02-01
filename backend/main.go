package main

import (
	"encoding/json"
	"fmt"
	"io/ioutil"
	"net/http"
	"os"
	"sync"
	"time"

	"github.com/gin-gonic/gin"
)

type DashboardStats struct {
	NetProfit    float64 `json:"net_profit"`
	TotalIncome  float64 `json:"total_income"`
	TotalExpense float64 `json:"total_expense"`
}

type Transaction struct {
	ID       string  `json:"id"`
	Amount   float64 `json:"amount"`
	Type     string  `json:"type"` // "income" or "expense"
	Category string  `json:"category"`
	Date     string  `json:"date"`
}

var (
	transactions []Transaction
	dataFilePath = "data.json"
	mutex        sync.Mutex
)

// Initialize data: Load from file or create default
func initData() {
	if _, err := os.Stat(dataFilePath); os.IsNotExist(err) {
		// Default mock data
		transactions = []Transaction{
			{ID: "1", Amount: 18200, Type: "income", Category: "Project A", Date: "2023-10-01"},
			{ID: "2", Amount: 5750, Type: "expense", Category: "Server Costs", Date: "2023-10-02"},
		}
		saveData()
	} else {
		loadData()
	}
}

func loadData() {
	mutex.Lock()
	defer mutex.Unlock()

	file, err := ioutil.ReadFile(dataFilePath)
	if err != nil {
		fmt.Println("Error reading data file:", err)
		return
	}
	json.Unmarshal(file, &transactions)
}

func saveData() {
	mutex.Lock()
	defer mutex.Unlock()

	file, _ := json.MarshalIndent(transactions, "", "  ")
	ioutil.WriteFile(dataFilePath, file, 0644)
}

func calculateStats() DashboardStats {
	mutex.Lock()
	defer mutex.Unlock()

	var stats DashboardStats
	for _, t := range transactions {
		if t.Type == "income" {
			stats.TotalIncome += t.Amount
		} else if t.Type == "expense" {
			stats.TotalExpense += t.Amount
		}
	}
	stats.NetProfit = stats.TotalIncome - stats.TotalExpense
	return stats
}

func main() {
	initData()

	r := gin.Default()

	// CORS
	r.Use(func(c *gin.Context) {
		c.Writer.Header().Set("Access-Control-Allow-Origin", "*")
		c.Writer.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
		c.Writer.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(204)
			return
		}
		c.Next()
	})

	api := r.Group("/api/v1")
	{
		api.GET("/dashboard/stats", func(c *gin.Context) {
			stats := calculateStats()
			c.JSON(http.StatusOK, stats)
		})

		api.GET("/transactions", func(c *gin.Context) {
			mutex.Lock()
			data := transactions
			mutex.Unlock()
			c.JSON(http.StatusOK, gin.H{
				"data": data,
			})
		})

		api.POST("/transactions", func(c *gin.Context) {
			var newTxn Transaction
			if err := c.ShouldBindJSON(&newTxn); err != nil {
				c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
				return
			}

			// Simple ID generation
			newTxn.ID = time.Now().Format("20060102150405")
			if newTxn.Date == "" {
				newTxn.Date = time.Now().Format("2006-01-02")
			}

			mutex.Lock()
			transactions = append(transactions, newTxn)
			mutex.Unlock()

			saveData() // Persist immediately

			c.JSON(http.StatusCreated, newTxn)
		})
	}

	r.Run(":8080")
}
