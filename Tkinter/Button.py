import tkinter as tk

root=tk.Tk()
root.title("Button")
root.geometry("500x400")
tk.Label(root,text="Name").pack()
tk.Entry(root).pack()
bt=tk.Button(root,text="click")
bt.pack()
root.mainloop()