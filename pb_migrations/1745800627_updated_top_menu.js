/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("7xpfaalq7hlim80")

  collection.name = "top_menu_tree"

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("7xpfaalq7hlim80")

  collection.name = "top_menu"

  return dao.saveCollection(collection)
})
