package com.nantestone.entity;

import java.io.Serial;
import java.io.Serializable;
import java.math.BigDecimal;

public class Book implements Serializable {
    @Serial
    private static final long serialVersionUID = 2L;

    private Integer id;
    private String bookName;
    private String bookAuthor;
    private BigDecimal bookPrice;
    private Integer bookAmount;
    private String bookType;

    @Override
    public String toString() {
        return "Book{" +
                "id=" + id +
                ", bookName='" + bookName + '\'' +
                ", bookAuthor='" + bookAuthor + '\'' +
                ", bookPrice=" + bookPrice +
                ", bookAmount=" + bookAmount +
                ", bookType='" + bookType + '\'' +
                '}';
    }

    public Book() {
    }

    public Book(Integer id, String bookName, String bookAuthor, BigDecimal bookPrice, int bookAmount, String bookType) {
        this.id = id;
        this.bookName = bookName;
        this.bookAuthor = bookAuthor;
        this.bookPrice = bookPrice;
        this.bookAmount = bookAmount;
        this.bookType = bookType;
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

    public void setBookAmount(int bookAmount) {
        this.bookAmount = bookAmount;
    }

    public String getBookType() {
        return bookType;
    }

    public void setBookType(String bookType) {
        this.bookType = bookType;
    }
}
