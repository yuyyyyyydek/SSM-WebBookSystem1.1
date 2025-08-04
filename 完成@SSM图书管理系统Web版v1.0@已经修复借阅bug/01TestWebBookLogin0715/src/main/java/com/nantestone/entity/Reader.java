package com.nantestone.entity;

public class Reader  extends BaseUser{

    private Integer id;
    private String reader;
    private String readerPassword;


    @Override
    public String getRole() {
        return "reader";
    }

    @Override
    public String toString() {
        return "Reader{" +
                "id=" + id +
                ", reader='" + reader + '\'' +
                ", readerPassword='" + readerPassword + '\'' +
                '}';
    }

    public Reader() {
    }

    public Reader(Integer id, String reader, String readerPassword) {
        this.id = id;
        this.reader = reader;
        this.readerPassword = readerPassword;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getReader() {
        return reader;
    }

    public void setReader(String reader) {
        this.reader = reader;
    }

    public String getReaderPassword() {
        return readerPassword;
    }

    public void setReaderPassword(String readerPassword) {
        this.readerPassword = readerPassword;
    }
}
