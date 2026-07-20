export class BaseTransformer<TViewModel, TModel> {
  /**
   * Converts a view model or a model to a model.
   * If the argument is a view model, it just casts it to a model.
   * If the argument is a model, it just returns it as is.
   * This method is useful when you want to transform a view model to a model
   * without explicitly checking the type of the argument.
   * @param {TModel | TViewModel} data The view model or model to convert.
   * @returns {TModel} The converted model.
   */
  toModel(data: TModel | TViewModel): TModel {
    return data as TModel;
  }

  /**
   * Converts a model to a view model.
   * This implementation simply casts the model to a view model.
   * You should override this method in a derived class if you need a more sophisticated conversion.
   * @param {TModel} data The model to convert.
   * @returns {TViewModel | TModel} The converted view model.
   */
  toViewModel(data: TModel): TViewModel | TModel {
    return data;
  }
}
