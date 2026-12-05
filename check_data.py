import pandas as pd

df = pd.read_csv("cosmetics_sales_data.csv")

print("Dataset Preview:")
print(df.head())

print("\nDataset Shape:")
print(df.shape)

print("\nColumn Names:")
print(df.columns.tolist())

print("\nMissing Values:")
print(df.isnull().sum())

print("\nData Types:")
print(df.dtypes)

print("\nCountries:")
print(df["Country"].unique())

print("\nProducts:")
print(df["Product"].unique())

print("\nSales Persons:")
print(df["Sales Person"].nunique())

print("\nDate Range:")
print(df["Date"].min(), "to", df["Date"].max())

print("\nDuplicate Rows:")
print(df.duplicated().sum())