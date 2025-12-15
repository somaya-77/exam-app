import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { axiosInstance } from "../axios";



export const useDashboardGetAllExams = () => {
    return useQuery({
        queryKey: ["dashboard", "exams"],
        queryFn: async () => {
            const res = await axiosInstance.get(`exams`);
            return res.data;
        },
    });
};

export const useDashboardGetAllQuestions = () => {
    return useQuery({
        queryKey: ["dashboard", "exams"],
        queryFn: async () => {
            const res = await axiosInstance.get(`questions`);
            return res.data;
        },
    });
};
// SUBJECTS
export const useDashboardGetAllSubjects = (page: number = 1) => {
    return useQuery({
        queryKey: ["dashboard", "subjects", page],
        queryFn: async () => {
            const res = await axiosInstance.get(`subjects?page=${page}`);
            return res.data;
        },
         placeholderData: (previousData) => previousData,
    });
};

export const useDashboardPostSubjects = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newSubject: { name: string }) => {
      const res = await axiosInstance.post('subjects', newSubject);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dashboard', 'subjects'] });
    },
  });
};
