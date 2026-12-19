import tkinter as tk

adarsh=tk.Tk()
adarsh.title("first tkinter window")
adarsh.geometry("500x400")
lable=tk.Label(adarsh,text="Name")
lable.pack()

adarsh.mainloop()