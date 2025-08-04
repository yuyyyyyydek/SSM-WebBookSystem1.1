package com.nantestone.entity;

public class Admin extends BaseUser{
    private Integer id;
    private String admini;
    private String admpass;

    @Override
    public String getRole(){
        return "admin";
    }


    public Admin() {
    }

    public Admin(Integer id, String admini, String admpass) {
        this.id = id;
        this.admini = admini;
        this.admpass = admpass;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getAdmini() {
        return admini;
    }

    public void setAdmini(String admini) {
        this.admini = admini;
    }

    public String getAdmpass() {
        return admpass;
    }

    public void setAdmpass(String admpass) {
        this.admpass = admpass;
    }

    @Override
    public String toString() {
        return "Admin{" +
                "id=" + id +
                ", admini='" + admini + '\'' +
                ", admpass='" + admpass + '\'' +
                '}';
    }
}
