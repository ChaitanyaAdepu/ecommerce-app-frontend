import { useState } from "react";
import apiClient from "../utils/api-client"; // Assuming Axios is configured here

const PostData = () => {
  const [response, setResponse] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const postData = async (endpoint, data, customConfig = {}) => {
    setIsLoading(true);
    setError("");

    try {
      const res = await apiClient.post(endpoint, data, customConfig);
      setResponse(res.data);
      return res.data; // Return response data for further processing
    } catch (err) {
      setError(err.message || "Something went wrong");
      throw err; // Rethrow error so the component using this hook can handle it
    } finally {
      setIsLoading(false);
    }
  };

  return { postData, response, error, isLoading };
};

export default PostData;
