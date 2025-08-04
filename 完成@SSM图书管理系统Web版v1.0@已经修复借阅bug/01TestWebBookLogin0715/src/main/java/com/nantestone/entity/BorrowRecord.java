package com.nantestone.entity;

import java.io.Serial;
import java.io.Serializable;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public class BorrowRecord implements Serializable {
    @Serial
    private static final long serialVersionUID = 3L;

    private Integer id;
    private String bookName;
    private String bookAuthor;
    private BigDecimal bookPrice;
    private Integer bookAmount;
    private String bookType;
    private String lender;
    private String mobile;
    private BigDecimal money;
    private String time;
    private Integer bookId;

    public BorrowRecord() {
    }

    public BorrowRecord(Integer id, String bookName, String bookAuthor, BigDecimal bookPrice, Integer bookAmount, String bookType, String lender, String mobile, BigDecimal money, String time, Integer bookId) {
        this.id = id;
        this.bookName = bookName;
        this.bookAuthor = bookAuthor;
        this.bookPrice = bookPrice;
        this.bookAmount = bookAmount;
        this.bookType = bookType;
        this.lender = lender;
        this.mobile = mobile;
        this.money = money;
        this.time = time;
        this.bookId = bookId;
    }

    @Override
    public String toString() {
        return "BorrowRecord{" +
                "id=" + id +
                ", bookName='" + bookName + '\'' +
                ", bookAuthor='" + bookAuthor + '\'' +
                ", bookPrice=" + bookPrice +
                ", bookAmount=" + bookAmount +
                ", bookType='" + bookType + '\'' +
                ", lender='" + lender + '\'' +
                ", mobile='" + mobile + '\'' +
                ", money=" + money +
                ", time='" + time + '\'' +
                ", bookId=" + bookId +
                '}';
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getBookName() {
        return bookName;
    }

    public void setBookName(String bookName) {
        this.bookName = bookName;
    }

    public String getBookAuthor() {
        return bookAuthor;
    }

    public void setBookAuthor(String bookAuthor) {
        this.bookAuthor = bookAuthor;
    }

    public BigDecimal getBookPrice() {
        return bookPrice;
    }

    public void setBookPrice(BigDecimal bookPrice) {
        this.bookPrice = bookPrice;
    }

    public Integer getBookAmount() {
        return bookAmount;
    }

    public void setBookAmount(Integer bookAmount) {
        this.bookAmount = bookAmount;
    }

    public String getBookType() {
        return bookType;
    }

    public void setBookType(String bookType) {
        this.bookType = bookType;
    }

    public String getLender() {
        return lender;
    }

    public void setLender(String lender) {
        this.lender = lender;
    }

    public String getMobile() {
        return mobile;
    }

    public void setMobile(String mobile) {
        this.mobile = mobile;
    }

    public BigDecimal getMoney() {
        return money;
    }

    public void setMoney(BigDecimal money) {
        this.money = money;
    }

    public String getTime() {
        return time;
    }

    public void setTime(String time) {
        this.time = time;
    }

    public Integer getBookId() {
        return bookId;
    }

    public void setBookId(Integer bookId) {
        this.bookId = bookId;
    }
}
