/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("8oevuhz2wiiazm6")

  collection.name = "categories_tree"
  collection.indexes = [
    "CREATE UNIQUE INDEX `idx_G16mSIc` ON `categories_tree` (`slug`)"
  ]

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("8oevuhz2wiiazm6")

  collection.name = "categories"
  collection.indexes = [
    "CREATE UNIQUE INDEX `idx_G16mSIc` ON `categories` (`slug`)"
  ]

  return dao.saveCollection(collection)
})
